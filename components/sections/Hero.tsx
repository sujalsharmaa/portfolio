import Image from 'next/image';
import { ArrowDown, Download } from 'lucide-react';
import ClusterMap from '@/components/ClusterMap';
import { links, resumeFileName } from '@/lib/site';

const Hero = () => (
  <section id="top" className="bg-mustard pb-14 pt-6 md:pb-20 lg:pt-10">
    <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
      <div>
        <div className="mb-7 flex items-center gap-4">
          <Image
            src="/media/sujal-sharma.jpg"
            alt="Sujal Sharma"
            width={72}
            height={72}
            priority
            className="h-[72px] w-[72px] rounded-full object-cover"
          />
          <p className="leading-snug">
            <span className="block font-bold">Sujal Sharma</span>
            Cloud &amp; DevOps Engineer, India
          </p>
        </div>

        <h1 className="text-[2.4rem] sm:text-5xl xl:text-[3.5rem]">
          I build distributed apps and run them on Kubernetes.
        </h1>

        <p className="mt-6 max-w-[34rem] text-lg">
          My projects ship through Jenkins and Argo CD, run behind an Istio mesh, and report to
          Prometheus and Grafana. I&apos;m certified in AWS development and Terraform.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-navy text-white hover:bg-navy-raised">
            See the projects <ArrowDown size={18} aria-hidden />
          </a>
          <a
            href={links.resume}
            download={resumeFileName}
            className="btn border-2 border-navy hover:bg-navy hover:text-white"
          >
            Download resume <Download size={18} aria-hidden />
          </a>
        </div>
      </div>

      <ClusterMap />
    </div>
  </section>
);

export default Hero;
