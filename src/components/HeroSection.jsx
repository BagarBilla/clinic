export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-cyan-500 to-emerald-500 px-6 pb-20 pt-16 text-white sm:px-8 lg:px-10">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(248,250,252,0.25),_transparent_30%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-slate-100">
            Trusted care for every family member
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Compassionate clinic care, modern patient experience.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100/90 sm:text-xl">
            Book appointments fast, connect with specialists instantly, and receive follow-up care that keeps your health on track. Designed for families, professionals, and busy lives.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#booking" className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-800">
              Book an Appointment
            </a>
            <a href="#services" className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/20">
              Explore services
            </a>
          </div>
        </div>

        <div className="grid gap-6 sm:max-w-md lg:max-w-xl">
          <div className="rounded-[32px] border border-white/15 bg-white/10 p-6 shadow-glow backdrop-blur-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-slate-100">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              Same-day booking available
            </span>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 text-2xl">🩺</div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-100/70">Primary care</p>
                <p className="mt-2 text-lg font-semibold">Experienced general practitioners</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 text-sm text-slate-100/80">
              <div className="flex items-center justify-between">
                <span>Online consultation</span>
                <span>24/7</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Clinic labs</span>
                <span>Fast reports</span>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/15 bg-white/10 p-6 shadow-glow backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Why patients love us</h2>
            <ul className="mt-5 space-y-4 text-sm text-slate-100/85">
              <li>Personalized treatment plans</li>
              <li>Multidisciplinary specialist teams</li>
              <li>Easy follow-ups from home</li>
            </ul>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-100/80">
              <div className="rounded-2xl bg-white/15 px-3 py-2">4.9</div>
              <span>⭐ 3,800+ reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
