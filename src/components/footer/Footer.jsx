import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from 'react-icons/fa';

const LINKS = ['home', 'about', 'experience', 'projects', 'contact'];

const SOCIALS = [
  { name: 'GitHub',   icon: FaGithub,         href: 'https://github.com/hazemsaad231' },
  { name: 'LinkedIn', icon: FaLinkedin,       href: 'https://www.linkedin.com/in/hazem-saad-719083282' },
  { name: 'WhatsApp', icon: FaWhatsapp,       href: 'https://wa.me/201062588052' },
  { name: 'Facebook', icon: FaFacebookSquare, href: 'https://www.facebook.com/hazem.mahisin' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05050a]/80 backdrop-blur-xl">
      <div className="section-container py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-purple-600 to-indigo-900
                             flex items-center justify-center border border-white/15 shadow-glow-sm">
              <span className="font-display text-sm font-bold text-white">HM</span>
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-semibold text-white">
                Hazem Mahisin
              </span>
              <span className="block text-[11px] font-mono text-slate-500">
                Software &amp; Full-Stack Developer
              </span>
            </div>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LINKS.map(link => (
              <a
                key={link}
                href={`#${link}`}
                className="text-xs sm:text-sm capitalize text-slate-400 hover:text-primary-light transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIALS.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center
                           text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/15 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 w-9 h-9 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center
                         text-primary-light hover:bg-primary hover:text-white transition-all"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {year} Hazem Mahisin. All rights reserved.</p>
          <p className="font-mono">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
