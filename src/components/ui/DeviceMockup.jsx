// Captura de una demo dentro de un navegador, con la versión mobile en un celular encima.
// `vtName` le da un view-transition-name a la captura para que "vuele" entre páginas.
const DeviceMockup = ({ demo, title, vtName, eager = false }) => (
  <div className="relative pb-10 pr-10 sm:pb-12 sm:pr-16">
    <div
      className="absolute -left-6 -top-6 h-40 w-40 rounded-full opacity-30 blur-3xl"
      style={{ backgroundColor: demo.color }}
    />
    <div
      className="relative overflow-hidden rounded-xl border border-paper-line bg-paper shadow-card dark:border-white/10"
      style={vtName ? { viewTransitionName: vtName } : undefined}
    >
      <div className="flex items-center gap-1.5 border-b border-paper-line bg-paper-light px-3 py-2 dark:border-white/10 dark:bg-ink-deep">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded bg-paper px-3 py-0.5 font-mono text-[10px] text-ink-soft dark:bg-ink-light dark:text-paper/60">
          {demo.host}
        </span>
      </div>
      <img
        src={demo.desktop}
        alt={`${title} — desktop`}
        width={1200}
        height={750}
        loading={eager ? 'eager' : 'lazy'}
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </div>
    <div className="absolute bottom-0 right-0 w-[26%] min-w-[90px] max-w-[150px] rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-card-hover">
      <img
        src={demo.mobile}
        alt={`${title} — mobile`}
        width={500}
        height={1080}
        loading="lazy"
        className="aspect-[500/1080] w-full rounded-[1rem] object-cover object-top"
      />
    </div>
  </div>
)

export default DeviceMockup
