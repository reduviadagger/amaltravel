import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Shield, Eye, Lock, Database, UserCheck, AlertTriangle, Trash2, CheckCircle } from 'lucide-react'

export default function PrivacyPage() {
  const sections = [
    {
      title: 'جمع البيانات',
      content: 'نجمع البيانات لغرض التوظيف فقط. نحتاج إلى معلوماتك الشخصية والمهنية لتتمكن من ربطك بجهات التوظيف المناسبة في إيطاليا. لا نجمع بيانات غير ضرورية أو غير متعلقة بهدفنا الأساسي.',
      icon: <Database className="h-6 w-6" />
    },
    {
      title: 'حماية البيانات',
      content: 'نحن لا نبيع البيانات أو نشاركها خارج غرض التوظيف. معلوماتك محمية بأعلى معايير الأمان ولا نشاركها مع أطراف ثالثة إلا عند الضرورة لتقديم الخدمة المطلوبة.',
      icon: <Shield className="h-6 w-6" />
    },
    {
      title: 'حقوقك في البيانات',
      content: 'لديك الحق في حذف البيانات عند الطلب. يمكنك أيضاً طلب نسخة من بياناتك أو تصحيح أي معلومات غير دقيقة. نحن ملتزمون بحماية حقوقك في الخصوصية.',
      icon: <Trash2 className="h-6 w-6" />
    },
    {
      title: 'استخدام البيانات',
      content: 'نستخدم بياناتك فقط لتقديم خدمات التوظيف، التواصل معك، وربطك بجهات العمل المناسبة. لا نستخدم بياناتك لأغراض تسويقية أو إعلانية غير متعلقة بخدماتنا.',
      icon: <Eye className="h-6 w-6" />
    },
    {
      title: 'مشاركة البيانات',
      content: 'قد نشارك بياناتك مع جهات التوظيف الموثوقة في إيطاليا فقط عند الحاجة لتقديم الخدمة. نضمن أن هذه الجهات تلتزم بمعايير حماية البيانات نفسها.',
      icon: <UserCheck className="h-6 w-6" />
    },
    {
      title: 'أمان البيانات',
      content: 'نستخدم تقنيات تشفير متقدمة لحماية بياناتك. جميع البيانات محمية أثناء النقل والتخزين باستخدام بروتوكولات أمان عالية المستوى.',
      icon: <Lock className="h-6 w-6" />
    },
    {
      title: 'الاحتفاظ بالبيانات',
      content: 'نحتفظ ببياناتك طالما كانت ضرورية لتقديم الخدمة. يمكنك طلب حذف بياناتك في أي وقت، وسنقوم بحذفها خلال 30 يوماً من طلبك.',
      icon: <CheckCircle className="h-6 w-6" />
    },
    {
      title: 'تحديث السياسة',
      content: 'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإشعارك بأي تغييرات مهمة عبر البريد الإلكتروني أو الموقع.',
      icon: <AlertTriangle className="h-6 w-6" />
    }
  ]

  const dataTypes = [
    {
      icon: <UserCheck className="h-6 w-6" />,
      title: 'المعلومات الشخصية',
      description: 'الاسم، البريد الإلكتروني، رقم الهاتف، العنوان'
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: 'المعلومات المهنية',
      description: 'السيرة الذاتية، الخبرة، المهارات، المؤهلات'
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: 'معلومات الاستخدام',
      description: 'نشاط الموقع، التفضيلات، ملفات تعريف الارتباط'
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: 'معلومات الأمان',
      description: 'عنوان IP، نوع المتصفح، معلومات الجهاز'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center ml-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900">سياسة الخصوصية</h1>
            </div>
            <p className="text-xl text-gray-600 mb-6">
              نحن ملتزمون بحماية خصوصيتك وبياناتك الشخصية
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="flex items-center space-x-2 rtl:space-x-reverse">
                <Lock className="h-4 w-4" />
                <span>آخر تحديث: 19 أكتوبر 2024</span>
              </Badge>
              <Badge variant="outline" className="flex items-center space-x-2 rtl:space-x-reverse">
                <Shield className="h-4 w-4" />
                <span>محمية ومشفرة</span>
              </Badge>
            </div>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-800">
                <AlertTriangle className="h-6 w-6 ml-3" />
                إشعار مهم
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-700 leading-relaxed">
                نجمع البيانات لغرض التوظيف فقط. لا نبيع البيانات أو نشاركها خارج غرض التوظيف. 
                يمكنك حذف البيانات عند الطلب.
              </p>
            </CardContent>
          </Card>

          {/* Data Types */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>أنواع البيانات التي نجمعها</CardTitle>
              <CardDescription>
                نقدم لك نظرة شاملة على أنواع المعلومات التي نجمعها
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dataTypes.map((type, index) => (
                  <div key={index} className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                      {type.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{type.title}</h3>
                      <p className="text-gray-600 text-sm">{type.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Privacy Sections */}
          <div className="space-y-6">
            {sections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 ml-3">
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
                  هل لديك أسئلة حول الخصوصية؟
                </h3>
                <p className="text-gray-600 mb-6">
                  فريق حماية البيانات متاح للإجابة على أي استفسارات حول سياسة الخصوصية
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:privacy@amal-pro.com"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <Shield className="h-5 w-5" />
                    <span>privacy@amal-pro.com</span>
                  </a>
                  <a
                    href="tel:+966501234567"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200"
                  >
                    <Lock className="h-5 w-5" />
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
