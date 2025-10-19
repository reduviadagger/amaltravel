import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Calendar, User, Shield, AlertTriangle, Building2, CheckCircle } from 'lucide-react'

export default function TermsPage() {
  const sections = [
    {
      title: 'طبيعة الخدمة',
      content: 'نحن لسنا جهة حكومية ولا نصدر التأشيرات. نحن منصة خاصة تربط بين المواهب العربية وجهات التوظيف الموثوقة في إيطاليا. نعمل كوسيط لتسهيل عملية البحث عن فرص العمل المناسبة.',
      icon: <Building2 className="h-6 w-6" />
    },
    {
      title: 'إجراءات التوظيف في إيطاليا',
      content: 'التوظيف في إيطاليا يتطلب إجراءات وتصاريح عمل سارية. نحن نرشدك خلال هذه الإجراءات ونساعدك في التواصل مع أصحاب العمل، لكن المسؤولية النهائية عن الحصول على التصاريح المطلوبة تقع على عاتقك وعاتق صاحب العمل.',
      icon: <FileText className="h-6 w-6" />
    },
    {
      title: 'الضمانات والنتائج',
      content: 'لا نضمن نتائج محددة، لكن نلتزم بالشفافية والمطابقة قدر الإمكان. نحن نعمل بجد لمساعدتك في العثور على فرصة عمل مناسبة، لكن النجاح يعتمد على عدة عوامل خارج سيطرتنا مثل متطلبات صاحب العمل والسلطات المختصة.',
      icon: <CheckCircle className="h-6 w-6" />
    },
    {
      title: 'مسؤوليات المستخدم',
      content: 'يتعهد المستخدم بتقديم معلومات صحيحة ودقيقة عند التسجيل. كما يتعهد بعدم استخدام الخدمة لأغراض غير قانونية أو مخالفة للقوانين المعمول بها في المملكة العربية السعودية أو إيطاليا.',
      icon: <User className="h-6 w-6" />
    },
    {
      title: 'الرسوم والدفع',
      content: 'قد تفرض رسوم على بعض الخدمات المقدمة. سيتم إعلام المستخدم بالرسوم المطلوبة بوضوح قبل تقديم الخدمة. جميع الرسوم غير قابلة للاسترداد إلا في الحالات المحددة في سياسة الاسترداد.',
      icon: <Calendar className="h-6 w-6" />
    },
    {
      title: 'الخصوصية وحماية البيانات',
      content: 'نلتزم بحماية خصوصية المستخدمين وبياناتهم الشخصية وفقاً لسياسة الخصوصية الخاصة بنا. لن نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك الصريحة.',
      icon: <Shield className="h-6 w-6" />
    },
    {
      title: 'إنهاء الخدمة',
      content: 'يحق لنا إنهاء أو تعليق حسابك في أي وقت إذا انتهكت هذه الشروط. كما يحق لك إنهاء حسابك في أي وقت بإشعار مسبق.',
      icon: <AlertTriangle className="h-6 w-6" />
    },
    {
      title: 'التعديلات على الشروط',
      content: 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إشعار المستخدمين بأي تغييرات عبر الموقع أو البريد الإلكتروني. استمرار استخدام الخدمة بعد التعديلات يعني قبولك للشروط الجديدة.',
      icon: <FileText className="h-6 w-6" />
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center ml-4">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">الشروط والأحكام</h1>
            </div>
            <p className="text-xl text-gray-600 mb-6">
              شروط واضحة ومفهومة لاستخدام خدماتنا
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="flex items-center space-x-2 rtl:space-x-reverse">
                <Calendar className="h-4 w-4" />
                <span>آخر تحديث: 19 أكتوبر 2024</span>
              </Badge>
              <Badge variant="outline" className="flex items-center space-x-2 rtl:space-x-reverse">
                <User className="h-4 w-4" />
                <span>للمستخدمين</span>
              </Badge>
            </div>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 bg-yellow-50 border-yellow-200">
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-800">
                <AlertTriangle className="h-6 w-6 ml-3" />
                إشعار مهم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-yellow-700 leading-relaxed">
                نحن لسنا جهة حكومية ولا نصدر التأشيرات. التوظيف في إيطاليا يتطلب إجراءات وتصاريح عمل سارية. 
                لا نضمن نتائج، لكن نلتزم بالشفافية والمطابقة قدر الإمكان.
              </p>
            </CardContent>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600 ml-3">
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

          {/* Contact Information */}
          <Card className="mt-12 bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  هل لديك أسئلة حول هذه الشروط؟
                </h3>
                <p className="text-gray-600 mb-6">
                  فريقنا متاح للإجابة على أي استفسارات حول شروط الاستخدام
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:legal@amal-pro.com"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <FileText className="h-5 w-5" />
                    <span>legal@amal-pro.com</span>
                  </a>
                  <a
                    href="tel:+966501234567"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <User className="h-5 w-5" />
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
