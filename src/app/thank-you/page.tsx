import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, MessageCircle, Home } from 'lucide-react'

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>

          {/* Success Message */}
          <Card>
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-gray-900 mb-6">
                تم استلام طلبك بنجاح
              </CardTitle>
              <CardDescription className="text-xl text-gray-600 leading-relaxed">
                سنتواصل معك عبر واتساب خلال 3 إلى 7 أيام. يرجى متابعة رسائلك.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="text-lg px-8 py-4">
                  <Link href="/">
                    <Home className="h-5 w-5 ml-2" />
                    العودة إلى الرئيسية
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4">
                  <a 
                    href="https://wa.me/966501234567" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5 ml-2" />
                    تواصل عبر واتساب
                  </a>
                </Button>
              </div>

              {/* Additional Info */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <h3 className="font-semibold text-green-800 mb-3 text-lg">
                  ما يمكنك توقعه
                </h3>
                <ul className="text-right space-y-2 text-green-700">
                  <li className="flex items-center justify-end space-x-2 rtl:space-x-reverse">
                    <span>مراجعة طلبك ومراجعة الوثائق المرفقة</span>
                    <CheckCircle className="h-4 w-4" />
                  </li>
                  <li className="flex items-center justify-end space-x-2 rtl:space-x-reverse">
                    <span>التواصل معك عبر واتساب لتوضيح التفاصيل</span>
                    <MessageCircle className="h-4 w-4" />
                  </li>
                  <li className="flex items-center justify-end space-x-2 rtl:space-x-reverse">
                    <span>تحديثك بحالة طلبك ومراحل المعالجة</span>
                    <CheckCircle className="h-4 w-4" />
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
