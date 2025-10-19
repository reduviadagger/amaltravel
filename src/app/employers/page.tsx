import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Building2, Users, Globe, Shield, CheckCircle, ArrowRight } from 'lucide-react'

export default function EmployersPage() {
  const benefits = [
    {
      icon: <Users className="h-6 w-6" />,
      title: 'مواهب مؤهلة',
      description: 'وصول إلى قاعدة بيانات واسعة من المواهب العربية المؤهلة والمتخصصة'
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: 'شبكة عالمية',
      description: 'شبكة من الشركاء والجهات الموثوقة في مختلف دول العالم'
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'ضمان الجودة',
      description: 'جميع المرشحين يخضعون لفحص دقيق ومراجعة شاملة قبل التوصية'
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: 'خدمة شاملة',
      description: 'نقدم خدمات متكاملة من البحث إلى التوظيف وما بعد التوظيف'
    }
  ]

  const services = [
    {
      title: 'البحث والاستقطاب',
      description: 'نبحث عن أفضل المواهب المناسبة لاحتياجاتك من خلال شبكتنا الواسعة',
      features: ['بحث متخصص', 'فلترة دقيقة', 'توصيات مخصصة']
    },
    {
      title: 'التقييم والفحص',
      description: 'نقوم بتقييم شامل للمرشحين من خلال اختبارات ومقابلات متخصصة',
      features: ['اختبارات تقنية', 'مقابلات شخصية', 'فحص الخلفية']
    },
    {
      title: 'الترتيب والتوظيف',
      description: 'نساعدك في ترتيب جميع الإجراءات القانونية والإدارية للتوظيف',
      features: ['إجراءات التأشيرة', 'ترتيب السكن', 'الاستقبال والتوجيه']
    },
    {
      title: 'المتابعة والدعم',
      description: 'نقدم دعم مستمر للموظفين الجدد لضمان نجاحهم في العمل',
      features: ['متابعة دورية', 'دعم إداري', 'حل المشاكل']
    }
  ]

  const stats = [
    { number: '500+', label: 'شركة شريكة' },
    { number: '10,000+', label: 'موظف تم توظيفه' },
    { number: '25+', label: 'دولة حول العالم' },
    { number: '95%', label: 'معدل الرضا' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              للشركات وأصحاب العمل
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              ابحث عن أفضل
              <span className="text-blue-600 block">المواهب العربية</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              نوفر لك أفضل المواهب العربية المؤهلة والمتخصصة لتنمية أعمالك ونجاح مشاريعك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="#contact">ابدأ الآن</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#services">اكتشف خدماتنا</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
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

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              لماذا تختار أمل للتشغيل الدولي؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم حلول متكاملة لاحتياجاتك من الموارد البشرية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                    {benefit.icon}
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدماتنا للشركات
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات لمساعدتك في العثور على أفضل المواهب
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center">
                    <Building2 className="h-6 w-6 text-blue-600 ml-3" />
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-600 ml-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              كيف نعمل معك
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              عملية بسيطة وفعالة لضمان حصولك على أفضل المواهب
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'تحديد الاحتياجات', description: 'نفهم متطلباتك ونحدد المواصفات المطلوبة' },
                { step: '02', title: 'البحث والاستقطاب', description: 'نبحث عن أفضل المرشحين المناسبين لاحتياجاتك' },
                { step: '03', title: 'التقييم والمراجعة', description: 'نقوم بتقييم المرشحين ومراجعة مؤهلاتهم' },
                { step: '04', title: 'التوصية والتوظيف', description: 'نوصي بأفضل المرشحين ونساعد في التوظيف' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-blue-600">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ابدأ رحلتك معنا اليوم
            </h2>
            <p className="text-xl mb-8 opacity-90">
              تواصل معنا لمعرفة كيف يمكننا مساعدتك في العثور على أفضل المواهب
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="mailto:employers@amal-pro.com">
                  تواصل معنا
                  <ArrowRight className="h-5 w-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600" asChild>
                <Link href="tel:+966501234567">
                  اتصل بنا
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
