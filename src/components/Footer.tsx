const Footer = () => {
  return (
    <footer className="w-full container mx-auto bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        {/* Footer top section */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="inline-flex items-center gap-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-purple-500 to-pink-500 text-xs font-bold text-white">
                DS
              </span>

              <span className="text-lg font-bold text-slate-900">
                Dev <span className="text-pink-500">Stack</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-xs leading-6 text-slate-500">
              Curated tools, technologies, and resources for
              developers building modern software.
            </p>

            <div className="mt-4 flex gap-4 text-xs font-medium text-slate-600">
              <a href="https://github.com/" className="hover:text-pink-500">
                GitHub
              </a>
              <a href="https://twitter.com/" className="hover:text-pink-500">
                Twitter
              </a>
              <a href="https://linkedin.com/" className="hover:text-pink-500">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-[10px] font-bold text-slate-900">
              PRODUCT
            </h3>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><a href="#home" className="hover:text-pink-500">Home</a></li>
              <li><a href="#technologies" className="hover:text-pink-500">Technologies</a></li>
              <li><a href="#projects" className="hover:text-pink-500">Projects</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-[10px] font-bold text-slate-900">
              COMPANY
            </h3>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><a href="#about" className="hover:text-pink-500">About</a></li>
              <li><a href="#contact" className="hover:text-pink-500">Contact</a></li>
              <li><a href="#careers" className="hover:text-pink-500">Careers</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-[10px] font-bold text-slate-900">
              LEGAL
            </h3>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><a href="#privacy" className="hover:text-pink-500">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-pink-500">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 text-[10px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Dev Stack. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-pink-500">Privacy</a>
            <a href="#terms" className="hover:text-pink-500">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;