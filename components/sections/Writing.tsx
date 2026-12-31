import { ArrowUpRight } from 'lucide-react';
import { links } from '@/lib/site';

const articles = [
  {
    title: 'Pain points of maneuvering distributed microservices in CloudSync with a limited budget',
    href: 'https://medium.com/@sujalsharma151/painpoints-of-maneuvering-distributed-microservices-in-my-project-cloudsync-with-limited-budget-2ff931c36835',
  },
  {
    title: 'The engineering pain points behind building the Excel clone SheetWise',
    href: 'https://medium.com/@sujalsharma151/the-engineering-pain-points-behind-building-excel-clone-sheetwise-73e9fbf62921',
  },
];

const Writing = () => (
  <section id="writing" className="section">
    <div className="wrap">
      <h2 className="section-title">What went wrong, written down</h2>
      <ul className="mt-10 grid gap-x-14 md:grid-cols-2">
        {articles.map((article) => (
          <li key={article.href} className="border-t-2 border-navy py-6">
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-start justify-between gap-6 text-xl font-semibold leading-snug transition-colors hover:text-ribbon md:text-2xl"
            >
              {article.title}
              <ArrowUpRight size={26} className="mt-0.5 shrink-0" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <a href={links.medium} target="_blank" rel="noopener noreferrer" className="text-link mt-2">
        All articles on Medium
      </a>
    </div>
  </section>
);

export default Writing;
