import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

interface Figure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface CaseStudy {
  name: string;
  summary: string;
  points: { title: string; text: string }[];
  note?: string;
  links: { label: string; href: string }[];
  app: Figure;
  diagrams: Figure[];
}

const caseStudies: CaseStudy[] = [
  {
    name: 'CloudSync',
    summary:
      'A cloud storage platform split into six services: authentication, upload, file, search, notification and payment.',
    points: [
      {
        title: 'Event-driven uploads',
        text: 'Kafka connects the services, with AI content moderation, metadata extraction and quota checks on uploaded files.',
      },
      {
        title: 'Search and state',
        text: 'Elasticsearch powers file search. PostgreSQL and Redis hold metadata and cache.',
      },
      {
        title: 'Operations',
        text: 'Istio circuit breaking, Fluentd and Kibana for logs, Prometheus and Grafana for metrics, and GitOps releases through Argo CD.',
      },
    ],
    links: [
      { label: 'Open CloudSync', href: 'https://drive.sujalsharma.in' },
      { label: 'Source code', href: 'https://github.com/sujalsharmaa/CloudSync' },
    ],
    app: {
      src: '/media/cloudsync-app.webp',
      alt: 'CloudSync landing page',
      caption: 'The CloudSync web app',
      width: 1440,
      height: 900,
    },
    diagrams: [
      {
        src: '/media/cloudsync-kubernetes.webp',
        alt: 'CloudSync architecture: Jenkins and Argo CD deploying six services, Kafka, Elasticsearch, Redis and PostgreSQL to Kubernetes',
        caption: 'Services, data stores and delivery pipeline',
        width: 2600,
        height: 2646,
      },
    ],
  },
  {
    name: 'SheetWise',
    summary:
      'A collaborative spreadsheet in the style of Google Sheets, with live multi-user editing and an AI assistant.',
    points: [
      {
        title: 'Real-time editing',
        text: 'A dedicated WebSocket service handles edits, scaled separately from the Node.js API, with Redis and PostgreSQL behind both.',
      },
      {
        title: 'Two deployments',
        text: 'I built it for Kubernetes, and for AWS with auto-scaling EC2 groups, load balancers and private subnets defined in Terraform.',
      },
      {
        title: 'Product features',
        text: 'Read and write permissions, sharing by email, chat, charts, and CSV import and export.',
      },
    ],
    note: 'I start the backend on request to keep cloud costs down. Terraform and EKS bring it up in under 30 minutes.',
    links: [
      { label: 'Open SheetWise', href: 'https://sujalsharma.in' },
      { label: 'Watch the demo', href: 'https://youtu.be/WFE_2O74kj8' },
      { label: 'Source code', href: 'https://github.com/sujalsharmaa/Excel' },
    ],
    app: {
      src: '/media/sheetwise-app.webp',
      alt: 'SheetWise spreadsheet editor',
      caption: 'The SheetWise editor',
      width: 1440,
      height: 900,
    },
    diagrams: [
      {
        src: '/media/sheetwise-aws.webp',
        alt: 'SheetWise on AWS: CloudFront and API Gateway in front of load balancers and auto-scaling groups inside a VPC',
        caption: 'The AWS deployment, provisioned with Terraform',
        width: 1872,
        height: 1120,
      },
      {
        src: '/media/sheetwise-kubernetes.webp',
        alt: 'SheetWise on Kubernetes: Jenkins and Argo CD deploying the API, WebSocket service, Redis, ChromaDB and PostgreSQL',
        caption: 'The Kubernetes deployment',
        width: 2000,
        height: 2693,
      },
    ],
  },
];

const otherProjects = [
  {
    name: 'YouTube Comments Downloader',
    description: 'Collects, processes and exports large volumes of YouTube comments.',
    tech: 'TypeScript, YouTube API',
    href: 'https://github.com/sujalsharmaa/youtube-comments-downloader',
    live: 'https://comments.sujalsharma.in',
  },
  {
    name: 'Go gRPC + GraphQL microservices',
    description: 'Go services that talk over gRPC behind a single GraphQL API.',
    tech: 'Go, PostgreSQL, Elasticsearch, Docker Compose',
    href: 'https://github.com/sujalsharmaa/go-grpc-graphql-microservices',
  },
  {
    name: 'URL Shortener',
    description: 'Short links with analytics, deployed as infrastructure-as-code.',
    tech: 'Node.js, Redis, Terraform',
    href: 'https://github.com/sujalsharmaa/Url-Shortner',
  },
  {
    name: 'LMS Platform',
    description: 'Learning platform with user management and course delivery.',
    tech: 'React, Node.js, MongoDB, PostgreSQL',
    href: 'https://github.com/sujalsharmaa/LMS-Platform',
  },
  {
    name: 'Twitter Clone',
    description: 'Social app with live updates over WebSockets.',
    tech: 'React, Node.js, MongoDB',
    href: 'https://github.com/sujalsharmaa/twitter',
  },
  {
    name: 'E-commerce App',
    description: 'Product catalogue, cart and payment integration.',
    tech: 'React, Node.js, MongoDB',
    href: 'https://github.com/sujalsharmaa/ecommerce-app',
  },
  {
    name: 'Percona MongoDB Operator',
    description: 'My fork of the Kubernetes operator for Percona Server for MongoDB.',
    tech: 'Kubernetes, MongoDB',
    href: 'https://github.com/sujalsharmaa/percona-server-mongodb-operator',
  },
  {
    name: 'Python ELK',
    description: 'Worked examples of logging from Python into the ELK stack.',
    tech: 'Python, Elasticsearch, Logstash, Kibana',
    href: 'https://github.com/sujalsharmaa/python-ELK',
  },
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Shot = ({
  figure,
  frame,
  zoom,
  wide,
}: {
  figure: Figure;
  frame: string;
  zoom?: boolean;
  wide?: boolean;
}) => {
  const image = (
    <Image
      src={figure.src}
      alt={figure.alt}
      width={figure.width}
      height={figure.height}
      sizes={wide ? '(min-width: 1240px) 1180px, 100vw' : '(min-width: 1024px) 700px, 100vw'}
      className={`w-full rounded-lg border border-rule object-cover object-top ${frame}`}
    />
  );
  return (
    <figure>
      {zoom ? (
        <a href={figure.src} {...external} className="block" aria-label={`${figure.caption}, open full size`}>
          {image}
        </a>
      ) : (
        image
      )}
      <figcaption className="mt-2 text-[15px] text-muted">
        {figure.caption}
        {zoom && '. Select to open full size.'}
      </figcaption>
    </figure>
  );
};

const Projects = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <h2 className="section-title">Two platforms, built and operated end to end</h2>

      {caseStudies.map((project) => (
        <article key={project.name} className="mt-12 border-t-2 border-navy pt-8 md:mt-20">
          <div className="grid gap-x-14 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h3 className="text-4xl md:text-5xl">{project.name}</h3>
            <div>
              <p className="max-w-[40rem] text-xl leading-snug">{project.summary}</p>
              <div className="mt-3 flex flex-wrap gap-x-7">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} {...external} className="text-link">
                    {link.label} <ArrowUpRight size={18} aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="order-2 lg:order-1">
              <dl className="space-y-6">
                {project.points.map((point) => (
                  <div key={point.title}>
                    <dt className="font-bold">{point.title}</dt>
                    <dd className="mt-1 text-muted">{point.text}</dd>
                  </div>
                ))}
              </dl>
              {project.note && (
                <p className="mt-8 rounded-lg bg-mustard/25 p-4 text-[16px]">{project.note}</p>
              )}
            </div>
            <div className="order-1 lg:order-2">
              <Shot figure={project.app} frame="aspect-[16/9]" />
            </div>
          </div>

          <div
            className={`mt-10 grid gap-8 ${project.diagrams.length > 1 ? 'md:grid-cols-2' : ''}`}
          >
            {project.diagrams.map((diagram) => (
              <Shot
                key={diagram.src}
                figure={diagram}
                zoom
                wide={project.diagrams.length === 1}
                frame={project.diagrams.length > 1 ? 'aspect-[5/3]' : 'aspect-[4/3] md:aspect-[2/1]'}
              />
            ))}
          </div>
        </article>
      ))}

      <h3 className="mt-20 text-2xl md:text-3xl">More on GitHub</h3>
      <ul className="mt-6 border-t-2 border-navy">
        {otherProjects.map((project) => (
          <li
            key={project.name}
            className="grid gap-x-8 gap-y-1 border-b border-rule py-4 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)] md:items-baseline"
          >
            <div>
              <a href={project.href} {...external} className="text-link">
                {project.name}
              </a>
              {project.live && (
                <a href={project.live} {...external} className="text-link ml-5 text-ribbon hover:text-navy">
                  Live
                </a>
              )}
            </div>
            <p>{project.description}</p>
            <p className="text-[15px] text-muted">{project.tech}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
