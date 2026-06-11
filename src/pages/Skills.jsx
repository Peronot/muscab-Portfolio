const skills = [
  ['Excel', '90%'],
  ['Finance', '85%'],
  ['Banking', '80%'],
  ['Communication', '90%'],
  ['Customer Service', '88%'],
  ['Data Analysis', '82%'],
]

function Skills() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">Skills</p>
      <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
        Technical and soft skills.
      </h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {skills.map(([name, value]) => (
          <div className="portfolio-card p-6" key={name}>
            <div className="flex justify-between text-sm font-black text-white">
              <span>{name}</span>
              <span className="text-red-500">{value}</span>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400" style={{ width: value }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
