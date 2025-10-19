import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Shield, Eye, Heart, Users, Building2, FileText, MessageSquare, ArrowRight, Clock, Lock, Award, CheckSquare } from 'lucide-react'

export default function HomePage() {
  const valueProps = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'موثوقية عالية',
      description: 'نراجع ملفك بعناية ونطابقه مع جهة عمل مناسبة.'
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: 'وضوح كامل',
      description: 'نوضح الشروط والتكاليف قبل أي دفع.'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'دعم إنساني',
      description: 'نتابعك خطوة بخطوة عبر واتساب.'
    }
  ]

  const stats = [
    { number: '1,200+', label: 'طلبات معالجة' },
    { number: '150+', label: 'شركاء توظيف' },
    { number: '98%', label: 'رضا المتقدمين' }
  ]

  const steps = [
    {
      number: '1',
      title: 'التقديم',
      description: 'عبّئ بياناتك بدقة وأرفق المستندات المطلوبة.',
      icon: <FileText className="h-6 w-6" />
    },
    {
      number: '2',
      title: 'المراجعة والمواءمة',
      description: 'نراجع ملفك ونبحث لك عن أنسب جهة عمل.',
      icon: <CheckSquare className="h-6 w-6" />
    },
    {
      number: '3',
      title: 'التواصل',
      description: 'نرتّب التواصل مع صاحب العمل والمتابعة.',
      icon: <MessageSquare className="h-6 w-6" />
    },
    {
      number: '4',
      title: 'الإرشاد',
      description: 'نرشدك للخطوات القانونية والعملية حتى الانطلاق.',
      icon: <ArrowRight className="h-6 w-6" />
    }
  ]

  const trustItems = [
    {
      icon: <Lock className="h-6 w-6" />,
      title: 'بياناتك آمنة',
      description: 'نحمي معلوماتك بأعلى معايير الأمان'
    },
    {
      icon: <Building2 className="h-6 w-6" />,
      title: 'جهات عمل موثوقة',
      description: 'نعمل فقط مع جهات توظيف معتمدة'
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: 'التزام بالنزاهة',
      description: 'نلتزم بأعلى معايير الشفافية'
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: 'خطوات واضحة',
      description: 'جميع الإجراءات واضحة ومفهومة'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-8 sm:py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  طريقك المهني
                  <span className="text-green-600 block">نحو إيطاليا</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 mt-4 sm:mt-6 leading-relaxed px-4 sm:px-0">
                  نربطك بعقود عمل خاصة لدى جهات توظيف موثوقة. لسنا جهة حكومية.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 px-4 sm:px-0">
                <Button size="lg" className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3" asChild>
                  <Link href="/apply">قدّم طلبك الآن</Link>
                </Button>
                <Button variant="outline" size="lg" className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3" asChild>
                  <Link href="#how">كيف نعمل</Link>
                </Button>
              </div>
            </div>

            <div className="lg:justify-self-end px-4 sm:px-0">
              <Card className="p-4 sm:p-6 max-w-sm mx-auto lg:mx-0 shadow-lg">
                <CardContent className="space-y-4 sm:space-y-5">
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">تعبئة الطلب</span>
                    </div>
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">الدفع الآمن</span>
                    </div>
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-gray-700">المراجعة والمواءمة</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2 sm:p-3">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse mb-1">
                      <Clock className="h-3 w-3 text-green-600" />
                      <span className="text-xs font-medium text-green-800">مدة الاستجابة</span>
                    </div>
                    <p className="text-xs text-green-700 leading-relaxed">
                      بعد تعبئة الطلب والدفع، سنتواصل معك خلال 3–7 أيام عبر واتساب.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valueProps.map((prop, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-md transition-shadow duration-200">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto text-green-600">
                    {prop.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{prop.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{prop.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-100">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              كيف نعمل
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              عملية بسيطة وواضحة لضمان حصولك على أفضل فرصة عمل
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-md transition-shadow duration-200">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold">
                    {step.number}
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto text-green-600">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Compliance Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ثقتك هي أولويتنا
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              نلتزم بأعلى معايير الأمان والموثوقية في جميع خدماتنا
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustItems.map((item, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-md transition-shadow duration-200">
                <CardContent className="space-y-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto text-blue-600">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ابدأ الآن
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              انضم إلى آلاف المهنيين الذين حققوا أحلامهم المهنية في إيطاليا
            </p>
            <Button size="lg" variant="secondary" className="text-base px-6 py-3" asChild>
              <Link href="/apply">قدّم طلبك الآن</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
