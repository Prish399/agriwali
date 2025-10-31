import React from 'react';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const footerLinks = {
    'Quick Links': [
      { text: 'Home', href: 'hero' },
      { text: 'Programs', href: 'features' },
      { text: 'Our Mission', href: 'about' },
      { text: 'Contact', href: 'contact' },
    ],
    'Resources': [
      { text: 'Blog', href: '#' },
      { text: 'FAQs', href: '#' },
      { text: 'Partners', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>, href: '#' },
    { name: 'Twitter', icon: <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C7.68 9.09 4.07 7.13 1.64 4.15c-.33.57-.52 1.23-.52 1.94 0 1.49.76 2.81 1.91 3.58-.71 0-1.37-.22-1.95-.54v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.5 20.33 8.79c0-.21 0-.42-.01-.63.84-.6 1.56-1.36 2.14-2.23z"></path></svg>, href: '#' },
    { name: 'Instagram', icon: <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.552 0-3.92.016-5.29.076-2.828.13-4.144 1.442-4.273 4.273-.06 1.37-.076 1.738-.076 5.29s.016 3.92.076 5.29c.13 2.831 1.445 4.143 4.273 4.273 1.37.06 1.738.076 5.29.076s3.92-.016 5.29-.076c2.828-.13 4.144-1.442 4.273-4.273.06-1.37.076-1.738.076-5.29s-.016-3.92-.076-5.29c-.13-2.831-1.445-4.143-4.273-4.273-1.37-.06-1.738-.076-5.29-.076zm0 4.688a5.137 5.137 0 1 0 0 10.274 5.137 5.137 0 0 0 0-10.274zm0 8.468a3.333 3.333 0 1 1 0-6.666 3.333 3.333 0 0 1 0 6.666zm5.338-9.87a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"></path></svg>, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <a href="#hero" onClick={() => scrollToSection('hero')} className="text-3xl font-bold text-emerald-400">
              AgriWelfare
            </a>
            <p className="text-gray-400 text-base">
              Cultivating a sustainable future for agriculture and farmers worldwide.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                  <span className="sr-only">{item.name}</span>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Quick Links</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks['Quick Links'].map((item) => (
                    <li key={item.text}>
                      <a href={`#\${item.href}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }} className="text-base text-gray-400 hover:text-white transition-colors duration-300">{item.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Resources</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks['Resources'].map((item) => (
                    <li key={item.text}>
                      <a href={item.href} className="text-base text-gray-400 hover:text-white transition-colors duration-300">{item.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} AgriWelfare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;