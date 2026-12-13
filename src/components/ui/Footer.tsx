import Link from 'next/link';

export const Footer = () => (
  <footer id="contact" className="relative material-background border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div><p className="section-tag">Your next detail</p><h2 className="text-4xl md:text-5xl font-light tracking-tight">Give your car<br /><span className="text-emerald-400">the attention it deserves.</span></h2></div>
        <Link href="#booking" className="btn-primary text-center">Discuss your vehicle</Link>
      </div>
      <div className="mt-16 border-t border-white/10 pt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="#hero" className="text-xl tracking-widest font-light">Prime Detail</Link>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm text-white/60">
          <Link href="#services" className="hover:text-emerald-300">Services</Link><Link href="#process" className="hover:text-emerald-300">Process</Link><Link href="#gallery" className="hover:text-emerald-300">Gallery</Link><Link href="#faq" className="hover:text-emerald-300">Questions</Link>
        </nav>
        <p className="text-sm text-white/40">© {new Date().getFullYear()} Prime Detail</p>
      </div>
    </div>
  </footer>
);
