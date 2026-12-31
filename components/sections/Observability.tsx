const recordings = [
  {
    src: '/media/kiali-traffic.mp4',
    poster: '/media/kiali-poster.webp',
    title: 'Service traffic in Kiali',
    text: 'Istio reports every call between the API, WebSocket service and data stores, so a failing dependency shows up in red on the graph.',
  },
  {
    src: '/media/grafana-node.mp4',
    poster: '/media/grafana-poster.webp',
    title: 'Node.js health in Grafana',
    text: 'Prometheus scrapes each pod for CPU, memory, heap and event loop lag, and the dashboard switches between them.',
  },
];

const Observability = () => (
  <section id="observability" className="section bg-navy text-white">
    <div className="wrap">
      <h2 className="section-title max-w-[22ch]">What SheetWise looks like while it runs</h2>
      <p className="mt-4 max-w-[38rem] text-lg text-white/80">
        Screen recordings from my own cluster.
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {recordings.map((recording) => (
          <figure key={recording.src}>
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={recording.poster}
              aria-label={recording.title}
              className="aspect-[9/4] w-full rounded-lg border border-navy-line bg-black"
            >
              <source src={recording.src} type="video/mp4" />
            </video>
            <figcaption className="mt-4">
              <h3 className="text-xl">{recording.title}</h3>
              <p className="mt-2 max-w-[36rem] text-white/80">{recording.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Observability;
