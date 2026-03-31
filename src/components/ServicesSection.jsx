const services = [
  {
    title: 'Preventive care',
    description: 'Annual exams, vaccinations, screenings, and family wellness plans for every age.',
    icon: '🛡️'
  },
  {
    title: 'Specialist access',
    description: 'Direct referrals to cardiology, pediatrics, dermatology, and women’s health experts.',
    icon: '👩‍⚕️'
  },
  {
    title: 'Virtual visits',
    description: 'Secure online consultations, follow-ups, and prescription renewals from home.',
    icon: '💻'
  },
  {
    title: 'Rapid diagnostics',
    description: 'On-site lab testing, imaging, and quick results so treatment starts sooner.',
    icon: '🧪'
  }
]

export default function ServicesSection() {
  return (
    <section id="services" className="mt-24">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-white px-6 py-12 shadow-lg shadow-slate-200 sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-600">Our services</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Comprehensive care built around your schedule.</h2>
            <p className="mt-5 max-w-xl text-slate-600 leading-7">From walk-ins to virtual follow-ups, our clinic blends modern convenience with compassionate care so you can focus on feeling better fast.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-2xl">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-slate-600 leading-6">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
