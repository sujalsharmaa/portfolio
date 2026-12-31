'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { links, resumeFileName } from '@/lib/site';

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#observability', label: 'Observability' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-mustard">
      <nav className="wrap" aria-label="Main">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="flex min-h-[44px] items-center text-lg font-bold tracking-tight">
            Sujal Sharma
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium decoration-2 underline-offset-8 hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={links.resume}
              download={resumeFileName}
              className="btn min-h-[40px] bg-navy text-white hover:bg-navy-raised"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="border-t border-navy/20 pb-5 pt-2 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[48px] items-center text-lg font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href={links.resume}
              download={resumeFileName}
              className="btn mt-2 w-full bg-navy text-white"
            >
              Download resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
