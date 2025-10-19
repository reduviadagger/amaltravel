import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RefreshCw, Clock, CheckCircle, XCircle, AlertCircle, DollarSign, Calendar, Edit } from 'lucide-react'

export default function RefundPage() {
  const sections = [
    {
      title: 'الرسوم المعلنة',
      content: 'قد توجد رسوم معالجة معلنة مسبقاً. نعرض جميع الرسوم بوضوح قبل أي دفع. لا توجد رسوم خفية أو غير معلنة. نضمن الشفافية الكاملة في جميع التكاليف.',
      icon: <DollarSign className="h-6 w-6" />
    },
    {
      title: 'شروط الاسترداد',
      content: 'الاسترداد متاح خلال 7 أيام إذا لم تبدأ المعالجة. بعد بدء المعالجة، قد تطبق رسوم إدارية بنسبة 5%. جميع طلبات الاسترداد تخضع للمراجعة والموافقة.',
      icon: <Clock className="h-6 w-6" />
    },
    {
      title: 'تحديث السياسة',
      content: 'السياسة قابلة للتحديث. سنقوم بإشعارك بأي تغييرات مهمة عبر البريد الإلكتروني أو الموقع. ننصحك بمراجعة هذه السياسة بانتظام.',
      icon: <Edit className="h-6 w-6" />
    },
    {
      title: 'إجراءات الاسترداد',
      content: 'لطلب الاسترداد، تواصل معنا عبر البريد الإلكتروني أو الهاتف. سنراجع طلبك خلال 2-3 أيام عمل ونحدد نوع الاسترداد المناسب.',
      icon: <RefreshCw className="h-6 w-6" />
    },
    {
      title: 'طرق الدفع والاسترداد',
      content: 'نقبل الدفع عبر البطاقات الائتمانية والتحويل البنكي. الاسترداد يتم عبر نفس طريقة الدفع المستخدمة. قد يستغرق الاسترداد 5-10 أيام عمل.',
      icon: <CheckCircle className="h-6 w-6" />
    },
    {
      title: 'الحالات الخاصة',
      content: 'في حالات خاصة مثل الأخطاء التقنية أو عدم تمكننا من تقديم الخدمة، نقدم استرداداً كاملاً. نحن ملتزمون بحماية حقوق عملائنا.',
      icon: <AlertCircle className="h-6 w-6" />
    }
  ]

  const timeframes = [
    {
      period: 'خلال 7 أيام',
      description: 'إلغاء الطلب قبل بدء المعالجة',
      refund: 'استرداد كامل',
      color: 'text-green-600 bg-green-100'
    },
    {
      period: 'بعد 7 أيام',
      description: 'إلغاء الطلب بعد بدء المعالجة',
      refund: 'استرداد جزئي (95%)',
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      period: 'بعد المقابلة',
      description: 'إلغاء الطلب بعد إجراء المقابلة',
      refund: 'مراجعة فردية',
      color: 'text-orange-600 bg-orange-100'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center ml-4">
                <RefreshCw className="h-6 w-6 text-orange-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">سياسة الاسترجاع</h1>
            </div>
            <p className="text-xl text-gray-600 mb-6">
              سياسة واضحة وشفافة لاسترداد الرسوم
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="flex items-center space-x-2 rtl:space-x-reverse">
                <Clock className="h-4 w-4" />
                <span>آخر تحديث: 19 أكتوبر 2024</span>
              </Badge>
              <Badge variant="outline" className="flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle className="h-4 w-4" />
                <span>قابلة للتحديث</span>
              </Badge>
            </div>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-800">
                <AlertCircle className="h-6 w-6 ml-3" />
                إشعار مهم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-orange-700 leading-relaxed">
                قد توجد رسوم معالجة معلنة مسبقاً. الاسترداد خلال 7 أيام إذا لم تبدأ المعالجة. 
                السياسة قابلة للتحديث.
              </p>
            </CardContent>
          </Card>

          {/* Refund Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 ml-3">
                      {section.icon}
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {section.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timeframes */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="text-2xl text-center">المواعيد الزمنية للاسترداد</CardTitle>
              <CardDescription className="text-center">
                الأوقات المحددة لطلب الاسترداد حسب المرحلة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeframes.map((timeframe, index) => (
                  <div key={index} className="flex items-center justify-between p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                      <Clock className="h-6 w-6 text-orange-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{timeframe.period}</h3>
                        <p className="text-gray-600">{timeframe.description}</p>
                      </div>
                    </div>
                    <Badge className={`${timeframe.color} text-lg px-4 py-2`}>
                      {timeframe.refund}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-12 bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  هل تريد طلب استرداد؟
                </h3>
                <p className="text-gray-600 mb-6">
                  تواصل معنا لطلب الاسترداد أو لأي استفسارات حول السياسة
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:refunds@amal-pro.com"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <RefreshCw className="h-5 w-5" />
                    <span>refunds@amal-pro.com</span>
                  </a>
                  <a
                    href="tel:+966501234567"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <Clock className="h-5 w-5" />
                    <span>+966 50 123 4567</span>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
