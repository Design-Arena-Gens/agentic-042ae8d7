export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6 sm:p-12">
      <main className="relative aspect-[3/4] w-full max-w-3xl overflow-hidden rounded-[38px] border border-cyan-200/20 bg-slate-950/70 shadow-[0_40px_120px_-40px_rgba(14,116,144,0.6)] backdrop-blur-2xl">
        <div className="absolute -top-24 left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/40 blur-3xl" />
        <div className="absolute -bottom-20 -right-16 h-80 w-80 rounded-full bg-emerald-400/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#164a7f_0%,transparent_60%)] opacity-60" />
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute inset-y-0 left-14 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-between p-10 sm:p-12">
          <header className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 text-xs uppercase tracking-[0.45em] text-cyan-200/90">
              Pharmacology Insights
            </span>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
                Pharmacology Chronicles
              </h1>
              <p className="mt-4 max-w-md text-sm uppercase tracking-[0.35em] text-cyan-100/70">
                MRCP · MBBS · Clinical Depth
              </p>
            </div>
          </header>

          <section className="space-y-6">
            <p className="max-w-lg text-base leading-relaxed text-slate-200/80">
              Comprehensive mechanisms, therapeutic strategies, and case-based mastery
              for modern pharmacology. Crafted for clinical excellence with exam-focused
              insights.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-widest text-cyan-100/70 sm:gap-6">
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-[0.7rem] text-slate-400">Volume</p>
                <p className="mt-2 text-xl font-semibold text-slate-100">2025 Edition</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-[0.7rem] text-slate-400">Feature</p>
                <p className="mt-2 text-xl font-semibold text-slate-100">
                  300+ Clinical Pearls
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-[0.7rem] text-slate-400">Focus</p>
                <p className="mt-2 text-xl font-semibold text-slate-100">
                  Mechanisms & Therapeutics
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-[0.7rem] text-slate-400">Companion</p>
                <p className="mt-2 text-xl font-semibold text-slate-100">
                  MCQs & Clinical Scenarios
                </p>
              </div>
            </div>
          </section>

          <footer className="flex flex-col gap-3 text-xs uppercase tracking-[0.4em] text-slate-300/80">
            <div className="flex items-center justify-between text-[0.75rem]">
              <span>Chief Author · Dr. Anirudh Khanna</span>
              <span>Foreword · Prof. Meera Sen</span>
            </div>
            <div className="flex items-center justify-between text-[0.75rem] text-cyan-100/70">
              <span>Clinical Pharmacology Institute</span>
              <span>Atlas Publishing</span>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
