import { links } from '@/lib/site';

const Footer = () => (
  <footer className="bg-navy py-8 text-white">
    <div className="wrap flex flex-col justify-between gap-3 text-[15px] sm:flex-row sm:items-center">
      <p>© {new Date().getFullYear()} Sujal Sharma</p>
      <div className="flex gap-6">
        {[
          ['GitHub', links.github],
          ['LinkedIn', links.linkedin],
          ['Medium', links.medium],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center underline-offset-4 hover:underline"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
