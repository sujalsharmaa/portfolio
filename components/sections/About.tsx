import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const certifications = [
  {
    name: 'AWS Certified Developer – Associate',
    badge: '/media/badge-aws.webp',
    href: 'https://www.credly.com/badges/4123f22a-6f59-4057-a587-42acce4da7d6/public_url',
  },
  {
    name: 'HashiCorp Certified: Terraform Associate (004)',
    badge: '/media/badge-terraform.webp',
    href: 'https://www.credly.com/badges/a6e8d9fb-3b9e-4e07-aa4c-90c29d5bf00e/public_url',
  },
];

const About = () => (
  <section id="about" className="section bg-[#f3f3f6]">
    <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
      <Image
        src="/media/sujal-sharma.jpg"
        alt="Portrait of Sujal Sharma"
        width={720}
        height={720}
        sizes="(min-width: 768px) 420px, 100vw"
        className="aspect-square w-full max-w-[440px] rounded-xl object-cover"
      />
      <div>
        <h2 className="section-title">I like owning the whole path, from commit to cluster</h2>
        <p className="mt-5 max-w-[40rem] text-lg">
          I write the services, containerise them, build the pipeline that ships them and watch how
          they behave under Istio and Prometheus. Doing it all on a personal budget has taught me to
          care about what infrastructure costs as well as whether it works.
        </p>

        <h3 className="mt-9 text-xl">Certifications</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-lg bg-white p-4"
              >
                <Image src={cert.badge} alt="" width={76} height={76} className="shrink-0" />
                <span className="leading-snug">
                  <span className="font-semibold">{cert.name}</span>
                  <span className="mt-1 flex items-center gap-1 text-[15px] text-muted underline-offset-4 group-hover:underline">
                    2026, verify on Credly <ArrowUpRight size={15} aria-hidden />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-9 text-xl">Education</h3>
        <p className="mt-2">
          Bachelor of Computer Applications, Shri Vaishnav Institute of Management, DAVV Indore.
          First division, CGPA 7.95.
        </p>
      </div>
    </div>
  </section>
);

export default About;
