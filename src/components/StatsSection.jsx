const stats = [
  { value: '12K+', label: 'Patients served' },
  { value: '98%', label: 'Patient satisfaction' },
  { value: '4.8/5', label: 'Average rating' }
]

export default function StatsSection() {
  return (
    <section className="mt-16 rounded-[32px] bg-slate-950 px-6 py-10 text-white shadow-lg shadow-slate-200 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-7 text-center">
              <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
              <p className="mt-3 text-sm text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
