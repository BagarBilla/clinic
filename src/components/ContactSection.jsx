export default function ContactSection() {
  return (
    <section className="mt-24 rounded-[32px] bg-gradient-to-br from-slate-900 to-slate-800 px-6 py-12 text-white shadow-xl sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Contact & support</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">We’re here whenever you need care.</h2>
          <p className="mt-5 max-w-xl text-slate-300 leading-7">Have questions about our clinic, specialists, or insurance support? Send a message and our team will respond within one business day.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Visit us</p>
              <p className="mt-3 text-base leading-6 text-slate-100">123 Wellness Way, Suite 200</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Open hours</p>
              <p className="mt-3 text-base leading-6 text-slate-100">Mon–Fri 8am–7pm • Sat 9am–2pm</p>
            </div>
          </div>
        </div>
        <div className="rounded-[28px] bg-slate-900/80 p-8 ring-1 ring-white/10 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-300">Quick message</p>
          <form className="mt-8 space-y-5">
            <label className="block text-sm text-slate-200">
              Email address
              <input type="email" className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" placeholder="you@example.com" />
            </label>
            <label className="block text-sm text-slate-200">
              Message
              <textarea rows="4" className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400" placeholder="Tell us how we can help"></textarea>
            </label>
            <button type="button" className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
