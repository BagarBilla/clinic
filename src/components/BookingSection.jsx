export default function BookingSection() {
  return (
    <section id="booking" className="mt-24 rounded-[32px] bg-white px-6 py-10 shadow-lg shadow-slate-200 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Appointment</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Book your visit in under 60 seconds.</h2>
            <p className="mt-4 text-slate-600 leading-7">Choose your doctor, select the service, and reserve the time that works best. Our simple booking flow helps every patient schedule care with confidence.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:w-[420px]">
            <div className="rounded-3xl bg-slate-950 px-5 py-5 text-white shadow-lg">
              <p className="text-sm uppercase text-slate-300">Fast check-in</p>
              <p className="mt-3 text-3xl font-semibold">15 min</p>
              <p className="mt-2 text-sm text-slate-400">Average wait time</p>
            </div>
            <div className="rounded-3xl bg-cyan-500 px-5 py-5 text-white shadow-lg">
              <p className="text-sm uppercase text-slate-100/80">Care team</p>
              <p className="mt-3 text-3xl font-semibold">25+</p>
              <p className="mt-2 text-sm text-slate-100/80">Specialists available</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-semibold">Schedule your consultation</h3>
            <form className="mt-8 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  Full name
                  <input type="text" className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="Jane Doe" />
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  Phone or email
                  <input type="text" className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500" placeholder="+1 555 123 4567" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-700">
                  Service
                  <select className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500">
                    <option>General checkup</option>
                    <option>Family medicine</option>
                    <option>Pediatric care</option>
                    <option>Telehealth visit</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-700">
                  Preferred date
                  <input type="date" className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500" />
                </label>
              </div>
              <button type="button" className="w-full rounded-2xl bg-slate-950 px-5 py-4 text-base font-semibold text-white transition hover:bg-slate-800">
                Reserve appointment
              </button>
            </form>
          </div>

          <div className="space-y-6 rounded-[28px] bg-gradient-to-br from-cyan-500 to-sky-600 p-8 text-white shadow-xl">
            <h3 className="text-2xl font-semibold">Need help choosing?</h3>
            <p className="text-slate-100/90 leading-7">Our care coordinators guide patients with insurance questions, specialist referrals, and urgent concerns so every visit feels easy from start to finish.</p>
            <div className="space-y-4 rounded-3xl bg-white/10 p-5">
              <div className="flex items-center justify-between text-sm text-slate-100/85">
                <span>Family medicine</span>
                <span>Available</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-100/85">
                <span>Child wellness</span>
                <span>Open</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-100/85">
                <span>Telehealth</span>
                <span>24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
