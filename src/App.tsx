const FEATURES = [
  {
    label: "Craft",
    title: "Build from what the world gives you",
    body: "Break down the terrain into raw materials and turn them into gear, structures, and tools that actually change how you play.",
  },
  {
    label: "Explore",
    title: "Chunks load as fast as you can run",
    body: "Tune render distance and chunk size to match your device. Termux-built and optimized down to low-end Android hardware.",
  },
  {
    label: "Play together",
    title: "Drop into a live server in seconds",
    body: "Browse open worlds, see who's online, and join a real-time session over a persistent socket connection — no lobbies, no waiting.",
  },
];

const CHUNK_TICKER = [
  "CHUNK 0,0 LOADED",
  "CHUNK 0,1 LOADED",
  "CHUNK 1,0 LOADED",
  "PLAYER JOINED",
  "WORLD SYNCED",
  "CHUNK 1,1 LOADED",
  "CHUNK 2,0 LOADED",
  "CRAFT: IRON PICKAXE",
];

function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#E8EAED]">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0B0F1A]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" className="h-6.5 w-6.5 rounded-md" />
            <span className="font-mono text-sm font-bold tracking-[0.08em]">
              AURORA RUSH
            </span>
          </div>
          <a
            href="#download"
            className="rounded-lg border border-[#81C784]/35 px-3.5 py-2 font-mono text-[13px] font-bold text-[#81C784] transition-colors hover:border-[#81C784] hover:bg-[#81C784]/10"
          >
            Download
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden px-6 pt-24">
          {/* Aurora bands */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="animate-drift absolute -left-[30%] -top-[140px] h-[340px] w-[160%] rounded-full bg-gradient-to-r from-[#81C784] to-[#4FC3F7] opacity-35 blur-[60px] [animation-duration:26s]" />
            <span className="animate-drift absolute -left-[30%] -top-[60px] h-[340px] w-[160%] rounded-full bg-gradient-to-r from-[#4FC3F7] to-[#7E57C2] opacity-25 blur-[60px] [animation-delay:-6s] [animation-duration:32s]" />
            <span className="animate-drift absolute -left-[30%] -top-[180px] h-[340px] w-[160%] rounded-full bg-gradient-to-r from-[#7E57C2] to-[#81C784] opacity-20 blur-[60px] [animation-delay:-14s] [animation-duration:40s]" />
          </div>

          <div className="relative z-10 max-w-xl pb-28 text-center sm:max-w-2xl">
            <p className="mb-5 font-mono text-xs font-bold tracking-[0.14em] text-[#81C784]">
              FREE · ANDROID · REAL-TIME MULTIPLAYER
            </p>
            <h1 className="mb-5 font-mono text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              Craft under
              <br />
              the northern lights.
            </h1>
            <p className="mx-auto mb-9 max-w-md text-[17px] leading-relaxed text-[#8B92A0]">
              Aurora Rush is a live, persistent world you share with everyone
              on your server. Mine it, build on it, and defend it — together,
              in real time.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a
                href="#download"
                className="inline-flex items-center rounded-[10px] bg-[#81C784] px-6 py-3.5 font-mono text-sm font-bold text-[#0B0F1A] transition-transform hover:-translate-y-0.5 hover:bg-[#93D497]"
              >
                Get it on Android
              </a>
              <a
                href="#features"
                className="inline-flex items-center rounded-[10px] border border-white/15 px-6 py-3.5 font-mono text-sm font-bold transition-all hover:-translate-y-0.5 hover:border-white/40"
              >
                See how it plays
              </a>
            </div>
          </div>

          <svg
            className="absolute bottom-0 left-0 z-[1] h-40 w-full"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 160 L120 90 L220 130 L340 60 L460 120 L600 40 L740 120 L860 70 L980 130 L1120 50 L1260 120 L1440 80 L1440 160 Z"
              fill="#0B0F1A"
            />
          </svg>
        </section>

        {/* Chunk ticker */}
        <section
          className="overflow-hidden border-y border-[#2A2A32] bg-[#111215] py-3 whitespace-nowrap"
          aria-hidden="true"
        >
          <div className="animate-scroll inline-flex gap-10">
            {[...CHUNK_TICKER, ...CHUNK_TICKER].map((item, i) => (
              <span
                key={i}
                className="font-mono text-xs tracking-[0.06em] text-[#8B92A0]"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="mb-10 font-mono text-[13px] font-bold tracking-[0.14em] text-[#81C784]">
            HOW IT PLAYS
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURES.map((f) => (
              <article
                key={f.label}
                className="rounded-2xl border border-[#2A2A32] bg-[#1C1C22] p-7 transition-all hover:-translate-y-0.5 hover:border-[#81C784]/40"
              >
                <p className="mb-3.5 font-mono text-[11px] font-bold tracking-[0.1em] text-[#4FC3F7]">
                  {f.label.toUpperCase()}
                </p>
                <h3 className="mb-2.5 text-lg font-bold leading-snug">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#8B92A0]">
                  {f.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA band */}
        <section id="download" className="border-t border-[#2A2A32] bg-[#111215]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-24">
            <div>
              <h2 className="mb-2 font-mono text-2xl font-bold">
                Your world is already loading.
              </h2>
              <p className="max-w-md text-[#8B92A0]">
                Pick a server, drop in, and start crafting. Progress lives on
                the server, not your device.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center rounded-[10px] bg-[#81C784] px-7 py-4 font-mono text-[15px] font-bold text-[#0B0F1A] transition-transform hover:-translate-y-0.5 hover:bg-[#93D497]"
            >
              Download for Android
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#2A2A32]">
        <div className="mx-auto flex max-w-6xl justify-between px-6 py-8 font-mono text-xs text-[#8B92A0]">
          <span>© {new Date().getFullYear()} Techyra Private Ltd</span>
          <span className="opacity-60">Aurora Rush · aurorarush.qzz.io</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
