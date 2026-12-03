import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealFadeUp } from "../animations/textAnimations";
import { clients as defaultClients } from "../data/clientsData";

const ClientLogo = ({ client }) => (
  <div
    className="mx-6 flex h-16 w-40 shrink-0 items-center justify-center opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:text-maroon-light sm:mx-10 sm:w-48"
    title={client.name}
  >
    <span className="text-center font-display text-fluid-sm font-medium uppercase tracking-wide2 text-mist transition-colors duration-300 hover:text-maroon-light">
      {client.name}
    </span>
  </div>
);

const Clients = ({ clients = defaultClients }) => {
  const scopeRef = useScrollAnimation(({ scope }) => {
    revealFadeUp(".clients-heading", { trigger: scope });
  }, []);

  const loop = [...clients, ...clients];

  return (
    <section ref={scopeRef} className="relative bg-charcoal py-20 sm:py-24">
      <p className="clients-heading mb-12 px-6 text-center font-body text-fluid-xs uppercase tracking-wide3 text-steel sm:px-10">
        Trusted by developers &amp; design studios
      </p>

      <div className="marquee-wrap relative overflow-hidden">
        <div className="marquee-track">
          {loop.map((client, i) => (
            <ClientLogo key={`${client.id}-${i}`} client={client} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-charcoal to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-charcoal to-transparent sm:w-32" />
      </div>
    </section>
  );
};

export default Clients;
