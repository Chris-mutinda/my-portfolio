
function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-slate-950 border-t border-slate-800 px-6 py-12">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-2xl font-bold text-cyan-400"
            >
              Christopher Mutinda.
            </a>

            <p className="text-gray-400 mt-3 text-sm">
              Software Developer & IT Professional
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-cyan-400 transition text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <a
            href="#home"
            className="bg-cyan-500 text-slate-950 px-5 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition"
          >
            Back to Top ↑
          </a>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center">

          <p className="text-gray-500 text-sm">
            © {currentYear} Christopher Mutinda.
            All rights reserved.
          </p>

          <p className="text-gray-600 text-xs mt-2">
            Designed and developed with React and Tailwind CSS.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
