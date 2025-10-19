import { NextRequest, NextResponse } from 'next/server'

// In-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Rate limit: 5 requests per hour per IP
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour in milliseconds

function getRateLimitKey(ip: string): string {
  return `rate_limit_${ip}`
}

function isRateLimited(ip: string): boolean {
  const key = getRateLimitKey(ip)
  const now = Date.now()
  const record = rateLimitStore.get(key)

  if (!record) {
    rateLimitStore.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return false
  }

  if (now > record.resetTime) {
    // Reset the counter
    rateLimitStore.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return false
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true
  }

  // Increment counter
  record.count++
  rateLimitStore.set(key, record)
  return false
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')
  
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  
  if (realIP) {
    return realIP
  }
  
  return 'unknown'
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = getClientIP(request)
    
    // Check rate limit
    if (isRateLimited(clientIP)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      )
    }

    // Check if webhook URL is configured
    const webhookURL = process.env.MAKE_WEBHOOK_URL
    if (!webhookURL) {
      console.error('MAKE_WEBHOOK_URL environment variable is not set')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Get the form data
    const formData = await request.formData()
    
    // Check for honeypot field
    const websiteField = formData.get('website')
    if (websiteField && websiteField.toString().trim() !== '') {
      console.log('Spam detected - website field filled:', websiteField)
      return NextResponse.json(
        { error: 'Invalid submission detected' },
        { status: 400 }
      )
    }

    // Forward the form data to the webhook
    const webhookResponse = await fetch(webhookURL, {
      method: 'POST',
      body: formData,
      headers: {
        'User-Agent': 'Amal-Pro-RTL/1.0',
      },
    })

    // Check if webhook request was successful
    if (!webhookResponse.ok) {
      console.error('Webhook request failed:', webhookResponse.status, webhookResponse.statusText)
      return NextResponse.json(
        { error: 'Failed to process submission' },
        { status: 500 }
      )
    }

    // Get webhook response data
    let webhookData
    try {
      webhookData = await webhookResponse.json()
    } catch {
      webhookData = { status: 'success', message: 'Submission processed' }
    }

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Submission processed successfully',
      webhookStatus: webhookResponse.status,
      webhookData,
    })

  } catch (error) {
    console.error('API route error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': request.headers.get('origin') || '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  })
}
