import { Github, Linkedin, Mail } from 'lucide-react';
import { links } from '@/lib/site';

const Contact = () => (
  <section id="contact" className="section bg-mustard">
    <div className="wrap">
      <h2 className="text-4xl md:text-6xl">Need someone to run your platform?</h2>
      <p className="mt-5 max-w-[36rem] text-lg">
        I&apos;m open to cloud, DevOps and platform engineering roles. Email is the quickest way to
        reach me.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${links.email}`} className="btn bg-navy text-white hover:bg-navy-raised">
          <Mail size={18} aria-hidden /> {links.email}
        </a>
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn border-2 border-navy hover:bg-navy hover:text-white"
        >
          <Linkedin size={18} aria-hidden /> LinkedIn
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn border-2 border-navy hover:bg-navy hover:text-white"
        >
          <Github size={18} aria-hidden /> GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
