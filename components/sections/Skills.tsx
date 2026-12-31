const skills = [
  {
    area: 'Cloud',
    tools: 'AWS: EKS, EC2, S3, IAM, RDS, Lambda, API Gateway, CloudFront, Route 53, CloudWatch',
    used: 'SheetWise on AWS',
  },
  {
    area: 'Containers and mesh',
    tools: 'Docker, Kubernetes, Helm, Istio, Nginx Ingress',
    used: 'CloudSync, SheetWise',
  },
  {
    area: 'Delivery',
    tools: 'Terraform, Jenkins, Argo CD, GitHub Actions, Bash, Linux',
    used: 'CloudSync, SheetWise, URL Shortener',
  },
  {
    area: 'Observability',
    tools: 'Prometheus, Grafana, Kiali, CloudWatch, Fluentd, Kibana',
    used: 'CloudSync, SheetWise',
  },
  {
    area: 'Backend',
    tools: 'Node.js, Express, Spring Boot, REST, GraphQL, gRPC, WebSockets',
    used: 'CloudSync, SheetWise, Go microservices',
  },
  {
    area: 'Languages',
    tools: 'TypeScript, JavaScript, Java, Python, Go',
    used: 'TypeScript in most projects, Go in the gRPC services',
  },
  {
    area: 'Data and messaging',
    tools: 'PostgreSQL, MongoDB, Redis, Elasticsearch, DynamoDB, ChromaDB, Kafka',
    used: 'CloudSync, SheetWise, LMS Platform',
  },
];

const Skills = () => (
  <section id="skills" className="section">
    <div className="wrap">
      <h2 className="section-title">Tools I use, and where I&apos;ve used them</h2>
      <dl className="mt-10 border-t-2 border-navy">
        {skills.map((row) => (
          <div
            key={row.area}
            className="grid gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)] md:items-baseline"
          >
            <dt className="text-xl font-bold">{row.area}</dt>
            <dd>{row.tools}</dd>
            <dd className="text-[15px] text-muted">{row.used}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
