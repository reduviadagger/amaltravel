import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { href: '/about', label: 'من نحن' },
      { href: '/contact', label: 'اتصل بنا' },
      { href: '/careers', label: 'الوظائف' },
    ],
    legal: [
      { href: '/legal/terms', label: 'الشروط والأحكام' },
      { href: '/legal/privacy', label: 'سياسة الخصوصية' },
      { href: '/legal/refund', label: 'سياسة الاسترجاع' },
    ],
    support: [
      { href: '/faq', label: 'الأسئلة الشائعة' },
      { href: '/help', label: 'المساعدة' },
      { href: '/apply', label: 'تقديم طلب' },
    ],
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">أ</span>
              </div>
              <span className="text-xl font-bold text-gray-900">أمل للتشغيل الدولي</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              منصة التشغيل الدولي الموثوقة التي تربط بين المواهب العربية والفرص العالمية
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">الشركة</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">صفحات قانونية</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">الدعم</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 rtl:space-x-reverse">
            <p className="text-gray-600 text-sm">
              © {currentYear} أمل للتشغيل الدولي. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <Link
                href="/legal/terms"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
              >
                الشروط والأحكام
              </Link>
              <Link
                href="/legal/privacy"
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
              >
                سياسة الخصوصية
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
