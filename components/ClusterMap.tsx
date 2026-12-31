'use client';

import { useState } from 'react';

type NodeId =
  | 'browser' | 'jenkins' | 'argo' | 'ingress'
  | 'api' | 'ws' | 'postgres' | 'redis' | 'chroma';

// Topology of the SheetWise cluster, as in public/media/sheetwise-kubernetes.webp
// and the Kiali traffic graph.
const nodes: Record<NodeId, { label: string; x: number; y: number; w: number }> = {
  browser: { label: 'Browser', x: 75, y: 30, w: 110 },
  jenkins: { label: 'Jenkins', x: 238, y: 30, w: 110 },
  argo: { label: 'Argo CD', x: 395, y: 30, w: 110 },
  ingress: { label: 'Ingress', x: 75, y: 134, w: 110 },
  api: { label: 'Node.js API', x: 115, y: 236, w: 140 },
  ws: { label: 'WebSocket', x: 345, y: 236, w: 140 },
  postgres: { label: 'PostgreSQL', x: 82, y: 352, w: 120 },
  redis: { label: 'Redis', x: 232, y: 352, w: 110 },
  chroma: { label: 'ChromaDB', x: 380, y: 352, w: 120 },
};

const edges = {
  'browser-ingress': 'M75 50V114',
  'ingress-api': 'M75 154V216',
  'ingress-ws': 'M130 134H315V216',
  'api-postgres': 'M75 256V332',
  'api-redis': 'M130 256V292H215V332',
  'api-chroma': 'M160 256V274H400V332',
  'ws-redis': 'M330 256V292H249V332',
  'ws-postgres': 'M300 256V312H105V332',
  'jenkins-argo': 'M293 30H340',
  'argo-api': 'M380 50V178H160V216',
  'argo-ws': 'M395 50V216',
};

type EdgeId = keyof typeof edges;

const routes: { label: string; caption: string; path: EdgeId[] }[] = [
  {
    label: 'Edit a cell',
    caption:
      'The WebSocket service carries live edits. Redis keeps its pods in step and PostgreSQL stores the sheet.',
    path: ['browser-ingress', 'ingress-ws', 'ws-redis', 'ws-postgres'],
  },
  {
    label: 'Sign in',
    caption:
      'Nginx Ingress sends the request to the Node.js API, which works against PostgreSQL and Redis.',
    path: ['browser-ingress', 'ingress-api', 'api-postgres', 'api-redis'],
  },
  {
    label: 'Ask the AI',
    caption: 'Assistant requests go through the Node.js API, which is backed by ChromaDB.',
    path: ['browser-ingress', 'ingress-api', 'api-chroma'],
  },
  {
    label: 'Ship a release',
    caption:
      'Jenkins scans with SonarQube and Trivy, builds the image and updates the manifests. Argo CD syncs the cluster.',
    path: ['jenkins-argo', 'argo-api', 'argo-ws'],
  },
];

const ClusterMap = () => {
  const [active, setActive] = useState(0);
  const route = routes[active];
  const lit = new Set(route.path.flatMap((edge) => edge.split('-')));

  return (
    <figure className="rounded-xl bg-navy p-4 text-white sm:p-6">
      <figcaption className="mb-4 text-[15px] text-white/80">
        Inside SheetWise, my real-time spreadsheet. Pick an action to trace it.
      </figcaption>

      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Action to trace">
        {routes.map((r, i) => (
          <button
            key={r.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`min-h-[44px] rounded-md px-2 text-[15px] font-semibold transition-colors ${
              i === active ? 'bg-mustard text-navy' : 'bg-navy-raised hover:bg-navy-line'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 460 412"
        className="w-full"
        role="img"
        aria-label={`Cluster map with the "${route.label}" route highlighted`}
      >
        <rect x="6" y="84" width="448" height="322" rx="10" className="fill-navy-raised" />
        <text x="440" y="396" textAnchor="end" className="fill-white/70 text-[13px]">
          Kubernetes + Istio
        </text>

        {Object.entries(edges).map(([id, d]) => (
          <path key={id} d={d} fill="none" strokeWidth="1.5" className="stroke-navy-line" />
        ))}
        {route.path.map((id) => (
          <g key={`${active}-${id}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={edges[id]} strokeWidth="2" className="stroke-ribbon-bright" />
            <path d={edges[id]} strokeWidth="6" className="route-flow stroke-ribbon-bright" />
          </g>
        ))}

        {Object.entries(nodes).map(([id, n]) => {
          const on = lit.has(id);
          return (
            <g key={id}>
              <rect
                x={n.x - n.w / 2}
                y={n.y - 20}
                width={n.w}
                height="40"
                rx="6"
                strokeWidth="1.5"
                className={`transition-colors duration-200 ${
                  on ? 'fill-white stroke-white' : 'fill-navy stroke-navy-line'
                }`}
              />
              <text
                x={n.x}
                y={n.y + 5.5}
                textAnchor="middle"
                className={`text-[16px] font-semibold ${on ? 'fill-navy' : 'fill-white/80'}`}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p aria-live="polite" className="mt-4 min-h-[4.9em] text-[16px] leading-relaxed sm:min-h-[3.3em]">
        {route.caption}
      </p>
    </figure>
  );
};

export default ClusterMap;
