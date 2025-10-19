import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { HelpCircle, MessageCircle, Phone, Mail, Shield, Clock, DollarSign, User, Lock, GraduationCap, Home, Car } from 'lucide-react'

export default function FAQPage() {
  const faqs = [
    {
      question: 'هل هذا الموقع حكومي؟',
      answer: 'لا، نحن منصة خاصة تربط المواهب العربية بجهات توظيف موثوقة في إيطاليا.',
      icon: <Shield className="h-5 w-5" />
    },
    {
      question: 'هل تضمنون عقد العمل أو التأشيرة؟',
      answer: 'نربطك بجهات توظيف موثوقة ونرشدك، لكن العقد والتأشيرة يعتمد على صاحب العمل والسلطات.',
      icon: <User className="h-5 w-5" />
    },
    {
      question: 'كم تستغرق العملية؟',
      answer: 'نتواصل معك خلال 3-7 أيام عبر واتساب. العملية الكاملة 2-4 أسابيع.',
      icon: <Clock className="h-5 w-5" />
    },
    {
      question: 'ما هي التكاليف؟',
      answer: 'الرسوم تختلف حسب الوظيفة. نعرض جميع التكاليف بوضوح قبل الدفع.',
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      question: 'كيف سيتم التواصل معي؟',
      answer: 'عبر واتساب خطوة بخطوة. يمكنك التواصل عبر البريد الإلكتروني أو الهاتف.',
      icon: <MessageCircle className="h-5 w-5" />
    },
    {
      question: 'هل معلوماتي آمنة؟',
      answer: 'نعم، نحمي معلوماتك بأعلى معايير الأمان ولا نشاركها مع أطراف ثالثة.',
      icon: <Lock className="h-5 w-5" />
    },
    {
      question: 'هل أحتاج خبرة أو شهادة؟',
      answer: 'المتطلبات تختلف حسب الوظيفة. سنوضح لك المتطلبات قبل التقديم.',
      icon: <GraduationCap className="h-5 w-5" />
    },
    {
      question: 'ماذا عن السكن والنقل؟',
      answer: 'نرشدك في البحث عن السكن وترتيب النقل. بعض أصحاب العمل يقدمون مساعدة.',
      icon: <Home className="h-5 w-5" />
    }
  ]

  const categories = [
    {
      title: 'الخدمة والطبيعة',
      icon: <Shield className="h-6 w-6" />,
      count: 2,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'الوقت والتكاليف',
      icon: <Clock className="h-6 w-6" />,
      count: 2,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'التواصل والأمان',
      icon: <MessageCircle className="h-6 w-6" />,
      count: 2,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'المتطلبات والخدمات',
      icon: <User className="h-6 w-6" />,
      count: 2,
      color: 'bg-orange-100 text-orange-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center ml-4">
              <HelpCircle className="h-6 w-6 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">الأسئلة الشائعة</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            إجابات سريعة وواضحة على أكثر الأسئلة شيوعاً
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {categories.map((category, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 pb-4">
                <div className={`w-10 h-10 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  {category.icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {category.title}
                </h3>
                <p className="text-xs text-gray-600">
                  {category.count} أسئلة
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl text-center">الأسئلة والأجوبة</CardTitle>
              <CardDescription className="text-center">
                اختر السؤال الذي تريد معرفة إجابته
              </CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-8">
              <Accordion type="single" collapsible className="w-full space-y-2">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="border border-gray-200 rounded-xl px-4 py-2 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <AccordionTrigger 
                      className="text-right text-base font-medium py-4 hover:no-underline [&[data-state=open]>svg]:rotate-180"
                      aria-expanded="false"
                    >
                      <div className="flex items-center space-x-3 rtl:space-x-reverse">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                          {faq.icon}
                        </div>
                        <span className="text-right">{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-right text-gray-600 leading-relaxed pb-4 pr-11">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Contact Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-8 pb-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  لم تجد إجابة لسؤالك؟
                </h3>
                <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                  فريقنا متاح لمساعدتك في أي وقت. تواصل معنا وسنكون سعداء لمساعدتك
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:info@amal-pro.com"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200 font-medium"
                  >
                    <Mail className="h-5 w-5" />
                    <span>info@amal-pro.com</span>
                  </a>
                  <a
                    href="tel:+966501234567"
                    className="flex items-center justify-center space-x-2 rtl:space-x-reverse bg-white text-green-600 px-6 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors duration-200 font-medium"
                  >
                    <Phone className="h-5 w-5" />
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
