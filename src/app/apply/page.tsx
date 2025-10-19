'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckCircle, Upload, User, FileText, AlertCircle, Info } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function ApplyPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1 - Personal Information
    fullName: '',
    dateOfBirth: '',
    maritalStatus: '',
    fullAddress: '',
    city: '',
    country: 'المغرب',
    whatsappNumber: '',
    email: '',
    currentJob: '',
    preferredSector: '',
    yearsOfExperience: '',
    additionalNotes: '',
    website: '', // Hidden spam trap
    
    // Step 2 - Documents
    document1: null as File | null,
    document2: null as File | null,
    confirmation: false
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isValid, setIsValid] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const steps = [
    { id: 1, title: 'المعلومات الشخصية', icon: <User className="h-5 w-5" /> },
    { id: 2, title: 'الوثائق والتأكيد', icon: <FileText className="h-5 w-5" /> }
  ]

  const maritalStatusOptions = [
    { value: 'أعزب', label: 'أعزب' },
    { value: 'متزوج', label: 'متزوج' },
    { value: 'أخرى', label: 'أخرى' }
  ]

  const sectorOptions = [
    { value: 'الزراعة', label: 'الزراعة' },
    { value: 'الضيافة', label: 'الضيافة' },
    { value: 'اللوجستيات', label: 'اللوجستيات' },
    { value: 'البناء', label: 'البناء' },
    { value: 'أخرى', label: 'أخرى' }
  ]

  const countryOptions = [
    { value: 'المغرب', label: 'المغرب' },
    { value: 'الجزائر', label: 'الجزائر' },
    { value: 'تونس', label: 'تونس' },
    { value: 'مصر', label: 'مصر' },
    { value: 'السعودية', label: 'السعودية' },
    { value: 'الإمارات', label: 'الإمارات' },
    { value: 'أخرى', label: 'أخرى' }
  ]

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('applyFormData')
    if (savedData) {
      setFormData(JSON.parse(savedData))
    }
  }, [])

  // Save data to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem('applyFormData', JSON.stringify(formData))
  }, [formData])

  // Validation function
  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'الاسم الكامل مطلوب'
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'تاريخ الميلاد مطلوب'
      if (!formData.maritalStatus) newErrors.maritalStatus = 'الحالة الاجتماعية مطلوبة'
      if (!formData.fullAddress.trim()) newErrors.fullAddress = 'العنوان الكامل مطلوب'
      if (!formData.city.trim()) newErrors.city = 'المدينة مطلوبة'
      if (!formData.country) newErrors.country = 'البلد مطلوب'
      if (!formData.whatsappNumber.trim()) newErrors.whatsappNumber = 'رقم واتساب مطلوب'
      if (!formData.currentJob.trim()) newErrors.currentJob = 'المهنة الحالية مطلوبة'
      if (!formData.preferredSector) newErrors.preferredSector = 'القطاع المفضل مطلوب'
      if (!formData.yearsOfExperience || parseInt(formData.yearsOfExperience) < 0) {
        newErrors.yearsOfExperience = 'سنوات الخبرة مطلوبة (0 أو أكثر)'
      }
      // Spam trap validation
      if (formData.website) newErrors.website = 'تم اكتشاف محاولة إرسال غير مرغوب فيها'
    }

    if (step === 2) {
      if (!formData.document1) newErrors.document1 = 'وثيقة الهوية/الجواز مطلوبة'
      if (!formData.document2) newErrors.document2 = 'وثيقة السيرة الذاتية/الشهادة مطلوبة'
      if (!formData.confirmation) newErrors.confirmation = 'يجب تأكيد صحة المعلومات'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Check if current step is valid
  useEffect(() => {
    setIsValid(validateStep(currentStep))
  }, [formData, currentStep])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleFileChange = (field: 'document1' | 'document2', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData(prev => ({ ...prev, [field]: file }))
      // Clear error when file is selected
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: '' }))
      }
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateStep(2)) {
      return
    }

    // Check honeypot field
    if (formData.website && formData.website.trim() !== '') {
      setErrors({ website: 'تم اكتشاف محاولة إرسال غير مرغوب فيها' })
      return
    }

    setIsSubmitting(true)

    try {
      // Create FormData for multipart/form-data submission
      const submitData = new FormData()
      
      // Add all form fields
      submitData.append('fullName', formData.fullName)
      submitData.append('dateOfBirth', formData.dateOfBirth)
      submitData.append('maritalStatus', formData.maritalStatus)
      submitData.append('fullAddress', formData.fullAddress)
      submitData.append('city', formData.city)
      submitData.append('country', formData.country)
      submitData.append('whatsappNumber', formData.whatsappNumber)
      submitData.append('email', formData.email || '')
      submitData.append('currentJob', formData.currentJob)
      submitData.append('preferredSector', formData.preferredSector)
      submitData.append('yearsOfExperience', formData.yearsOfExperience)
      submitData.append('additionalNotes', formData.additionalNotes || '')
      submitData.append('website', formData.website) // Honeypot field
      
      // Add files with proper metadata
      if (formData.document1) {
        submitData.append('document1', formData.document1)
        submitData.append('document1_filename', formData.document1.name)
        submitData.append('document1_mimetype', formData.document1.type)
      }
      
      if (formData.document2) {
        submitData.append('document2', formData.document2)
        submitData.append('document2_filename', formData.document2.name)
        submitData.append('document2_mimetype', formData.document2.type)
      }

      // Submit to API
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: submitData,
      })

      const result = await response.json()

      if (response.ok) {
        // Success - clear localStorage and redirect
        localStorage.removeItem('applyFormData')
        toast({
          variant: "success",
          title: "تم إرسال الطلب بنجاح!",
          description: "سنتواصل معك خلال 3-7 أيام عبر واتساب.",
        })
        router.push('/thank-you')
      } else {
        // Handle API errors
        const errorMessage = result.error || 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.'
        setErrors({ submit: errorMessage })
        toast({
          variant: "destructive",
          title: "خطأ في الإرسال",
          description: errorMessage,
        })
      }
    } catch (error) {
      console.error('Submission error:', error)
      const errorMessage = 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.'
      setErrors({ submit: errorMessage })
      toast({
        variant: "destructive",
        title: "خطأ في الإرسال",
        description: errorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              قدّم طلبك للعمل في إيطاليا
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 px-4 sm:px-0">
              املأ النموذج أدناه وسنقوم بالتواصل معك خلال 3-7 أيام
            </p>
            <Badge variant="secondary" className="text-xs sm:text-sm">
              خطوة {currentStep} من {steps.length}
            </Badge>
          </div>

              {/* Progress Indicator */}
              <div className="mb-8 sm:mb-12">
                <div className="flex items-center justify-between mb-4 px-2 sm:px-0" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={steps.length} aria-label="تقدم الطلب">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 ${
                        currentStep >= step.id 
                          ? 'bg-green-600 border-green-600 text-white' 
                          : 'bg-white border-gray-300 text-gray-400'
                      }`} aria-label={`الخطوة ${step.id}: ${step.title}`}>
                        {currentStep > step.id ? (
                          <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" aria-hidden="true" />
                        ) : (
                          <span aria-hidden="true" className="scale-75 sm:scale-90 md:scale-100">{step.icon}</span>
                        )}
                      </div>
                      <span className={`mr-2 sm:mr-3 md:mr-4 text-xs sm:text-sm font-medium hidden sm:block ${
                        currentStep >= step.id ? 'text-green-600' : 'text-gray-400'
                      }`}>
                        {step.title}
                      </span>
                      {index < steps.length - 1 && (
                        <div className={`w-8 sm:w-16 md:w-24 h-0.5 mx-2 sm:mx-3 md:mx-4 ${
                          currentStep > step.id ? 'bg-green-600' : 'bg-gray-300'
                        }`} aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
                <Progress value={progress} className="h-2" aria-label={`${Math.round(progress)}% مكتمل`} />
              </div>

          {/* Info Box */}
          <Card className="mb-8 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-blue-800 text-sm leading-relaxed">
                  قد نطلب رسوم معالجة بسيطة بعد التقديم. سنوضح كل التفاصيل قبل أي دفع.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {steps[currentStep - 1].icon}
                <span className="mr-3">{steps[currentStep - 1].title}</span>
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && 'يرجى إدخال معلوماتك الشخصية والمهنية'}
                {currentStep === 2 && 'ارفع الوثائق المطلوبة وأكد صحة المعلومات'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                          <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                              الاسم الكامل *
                            </label>
                            <Input
                              id="fullName"
                              name="fullName"
                              value={formData.fullName}
                              onChange={(e) => handleInputChange('fullName', e.target.value)}
                              placeholder="أدخل اسمك الكامل"
                              className={errors.fullName ? 'border-red-500' : ''}
                              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                              aria-invalid={!!errors.fullName}
                            />
                            {errors.fullName && (
                              <p id="fullName-error" className="text-red-500 text-xs mt-1" role="alert">
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">
                              تاريخ الميلاد *
                            </label>
                            <Input
                              id="dateOfBirth"
                              name="dateOfBirth"
                              type="date"
                              value={formData.dateOfBirth}
                              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                              className={errors.dateOfBirth ? 'border-red-500' : ''}
                              aria-describedby={errors.dateOfBirth ? 'dateOfBirth-error' : undefined}
                              aria-invalid={!!errors.dateOfBirth}
                            />
                            {errors.dateOfBirth && (
                              <p id="dateOfBirth-error" className="text-red-500 text-xs mt-1" role="alert">
                                {errors.dateOfBirth}
                              </p>
                            )}
                          </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          الحالة الاجتماعية *
                        </label>
                        <Select 
                          value={formData.maritalStatus} 
                          onValueChange={(value) => handleInputChange('maritalStatus', value)}
                        >
                          <SelectTrigger className={errors.maritalStatus ? 'border-red-500' : ''}>
                            <SelectValue placeholder="اختر حالتك الاجتماعية" />
                          </SelectTrigger>
                          <SelectContent>
                            {maritalStatusOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.maritalStatus && (
                          <p className="text-red-500 text-xs mt-1">{errors.maritalStatus}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          رقم واتساب *
                        </label>
                        <Input
                          type="tel"
                          value={formData.whatsappNumber}
                          onChange={(e) => handleInputChange('whatsappNumber', e.target.value)}
                          placeholder="+212 6 12 34 56 78"
                          className={errors.whatsappNumber ? 'border-red-500' : ''}
                        />
                        {errors.whatsappNumber && (
                          <p className="text-red-500 text-xs mt-1">{errors.whatsappNumber}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        العنوان الكامل *
                      </label>
                      <Input
                        value={formData.fullAddress}
                        onChange={(e) => handleInputChange('fullAddress', e.target.value)}
                        placeholder="أدخل عنوانك الكامل"
                        className={errors.fullAddress ? 'border-red-500' : ''}
                      />
                      {errors.fullAddress && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullAddress}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          المدينة *
                        </label>
                        <Input
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          placeholder="أدخل مدينتك"
                          className={errors.city ? 'border-red-500' : ''}
                        />
                        {errors.city && (
                          <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          البلد *
                        </label>
                        <Select 
                          value={formData.country} 
                          onValueChange={(value) => handleInputChange('country', value)}
                        >
                          <SelectTrigger className={errors.country ? 'border-red-500' : ''}>
                            <SelectValue placeholder="اختر بلدك" />
                          </SelectTrigger>
                          <SelectContent>
                            {countryOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.country && (
                          <p className="text-red-500 text-xs mt-1">{errors.country}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني (اختياري)
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="example@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          المهنة الحالية *
                        </label>
                        <Input
                          value={formData.currentJob}
                          onChange={(e) => handleInputChange('currentJob', e.target.value)}
                          placeholder="مثال: عامل زراعي"
                          className={errors.currentJob ? 'border-red-500' : ''}
                        />
                        {errors.currentJob && (
                          <p className="text-red-500 text-xs mt-1">{errors.currentJob}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          القطاع المفضل *
                        </label>
                        <Select 
                          value={formData.preferredSector} 
                          onValueChange={(value) => handleInputChange('preferredSector', value)}
                        >
                          <SelectTrigger className={errors.preferredSector ? 'border-red-500' : ''}>
                            <SelectValue placeholder="اختر القطاع المفضل" />
                          </SelectTrigger>
                          <SelectContent>
                            {sectorOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.preferredSector && (
                          <p className="text-red-500 text-xs mt-1">{errors.preferredSector}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        سنوات الخبرة *
                      </label>
                      <Input
                        type="number"
                        min="0"
                        value={formData.yearsOfExperience}
                        onChange={(e) => handleInputChange('yearsOfExperience', e.target.value)}
                        placeholder="0"
                        className={errors.yearsOfExperience ? 'border-red-500' : ''}
                      />
                      {errors.yearsOfExperience && (
                        <p className="text-red-500 text-xs mt-1">{errors.yearsOfExperience}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ملاحظات إضافية (اختياري)
                      </label>
                      <Textarea
                        value={formData.additionalNotes}
                        onChange={(e) => handleInputChange('additionalNotes', e.target.value)}
                        placeholder="أي معلومات إضافية تريد مشاركتها"
                        rows={3}
                      />
                    </div>

                    {/* Hidden spam trap */}
                    <div className="hidden">
                      <label htmlFor="website">Website</label>
                      <Input
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Documents and Confirmation */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    {/* Submission Error */}
                    {errors.submit && (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                        <div className="flex items-start space-x-3 rtl:space-x-reverse">
                          <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                          <p className="text-red-800 text-sm">{errors.submit}</p>
                        </div>
                      </div>
                    )}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            وثيقة 1: هوية/جواز *
                          </label>
                          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 sm:p-6 text-center hover:border-green-400 transition-colors">
                            <Upload className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-2 px-2">
                              ارفع وثيقة الهوية أو الجواز (JPG, PNG, PDF)
                            </p>
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={(e) => handleFileChange('document1', e)}
                              className="hidden"
                              id="document1-upload"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="text-xs sm:text-sm"
                              onClick={() => document.getElementById('document1-upload')?.click()}
                            >
                              اختر ملف
                            </Button>
                            {formData.document1 && (
                              <p className="text-xs sm:text-sm text-green-600 mt-2 break-all">
                                تم اختيار: {formData.document1.name}
                              </p>
                            )}
                          </div>
                          {errors.document1 && (
                            <p className="text-red-500 text-xs mt-1">{errors.document1}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            وثيقة 2: سيرة ذاتية/شهادة *
                          </label>
                          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 sm:p-6 text-center hover:border-green-400 transition-colors">
                            <Upload className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                            <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-2 px-2">
                              ارفع السيرة الذاتية أو الشهادة (JPG, PNG, PDF)
                            </p>
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={(e) => handleFileChange('document2', e)}
                              className="hidden"
                              id="document2-upload"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="text-xs sm:text-sm"
                              onClick={() => document.getElementById('document2-upload')?.click()}
                            >
                              اختر ملف
                            </Button>
                            {formData.document2 && (
                              <p className="text-xs sm:text-sm text-green-600 mt-2 break-all">
                                تم اختيار: {formData.document2.name}
                              </p>
                            )}
                          </div>
                          {errors.document2 && (
                            <p className="text-red-500 text-xs mt-1">{errors.document2}</p>
                          )}
                        </div>

                    <div className="flex items-start space-x-3 rtl:space-x-reverse">
                      <Checkbox
                        id="confirmation"
                        checked={formData.confirmation}
                        onCheckedChange={(checked) => {
                          setFormData(prev => ({ ...prev, confirmation: checked as boolean }))
                          if (errors.confirmation) {
                            setErrors(prev => ({ ...prev, confirmation: '' }))
                          }
                        }}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <label htmlFor="confirmation" className="text-sm font-medium text-gray-700 cursor-pointer">
                          أؤكد أن جميع المعلومات صحيحة وأن التوظيف يتطلب إجراءات قانونية. *
                        </label>
                        {errors.confirmation && (
                          <p className="text-red-500 text-xs mt-1">{errors.confirmation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                    {/* Navigation Buttons */}
                    <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 pt-6 border-t border-gray-200">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="w-full sm:w-auto order-2 sm:order-1"
                      >
                        رجوع
                      </Button>
                      {currentStep < steps.length ? (
                        <Button 
                          type="button" 
                          onClick={nextStep}
                          disabled={!isValid}
                          className="w-full sm:w-auto order-1 sm:order-2"
                        >
                          التالي
                        </Button>
                      ) : (
                        <Button 
                          type="submit"
                          disabled={!isValid || isSubmitting}
                          className="w-full sm:w-auto order-1 sm:order-2"
                        >
                          {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
                        </Button>
                      )}
                    </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
