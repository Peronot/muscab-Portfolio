import cvFile from '../assets/Muscab_Bile_Yuusuf_Professional_CV.pdf'
import profileImage from '../assets/muscab.jpeg'
import { Link } from 'react-router-dom'

const stats = [
  { value: '1+', label: 'Years of Experience' },
  { value: '12+', label: 'Projects Completed' },
  { value: '20+', label: 'Happy Clients' },
  { value: '5+', label: 'Certificates Earned' },
]

const skills = [
  'Banking',
  'Finance',
  'Financial Analysis',
  'Customer Service',
  'Excel',
  'Risk Management',
]

const services = [
  {
    title: 'Accounting Services',
    text: 'Clean records, organized documentation, and practical finance support.',
  },
  {
    title: 'Financial Reporting',
    text: 'Readable reports, summaries, and analysis for better decisions.',
  },
  {
    title: 'Banking Consultation',
    text: 'Support around account opening, customer service, and banking operations.',
  },
  {
    title: 'Data Analysis',
    text: 'Excel-based data entry, cleaning, analysis, and presentation.',
  },
]

const highlights = [
  'Salaam Somali Bank Internship',
  'University Finance Projects',
  'Research Work',
  'Customer Service Practice',
]

const achievements = ['Banking and Finance Degree', 'Salaam Somali Bank Internship', 'Professional Certificates']

const testimonials = [
  {
    quote:
      'Muscab is reliable, disciplined, and quick to understand professional banking tasks.',
    name: 'Academic Mentor',
  },
  {
    quote:
      'He communicates clearly and works well with teams, customers, and documentation.',
    name: 'Training Supervisor',
  },
]

function Home() {
  return (
    <div id="home" className="overflow-hidden">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,0.22),transparent_34%),linear-gradient(135deg,rgba(127,29,29,0.25),transparent_45%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Portfolio
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.03] text-white sm:text-6xl lg:text-7xl">
              Hello I am <span className="text-red-500">Muscab</span>
            </h1>
            <p className="typing-title mt-4 text-2xl font-black text-white sm:text-3xl">
              Banking & Finance Graduate
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300">
              Dedicated and ambitious Banking and Finance graduate from Somali
              International University, with practical internship experience at
              Salaam Somali Bank in customer service, account management, and
              banking operations.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link className="portfolio-btn" to="/contact">
                Hire Me
              </Link>
              <a
                className="portfolio-btn portfolio-btn-outline"
                download
                href={cvFile}
              >
                Download CV
              </a>
              <Link
                className="portfolio-btn portfolio-btn-ghost"
                to="/contact"
              >
                Contact Me
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-full bg-red-600/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-red-500/30 bg-gradient-to-b from-red-950/50 to-zinc-950 shadow-2xl shadow-red-950/30 transition duration-500 hover:-translate-y-2 hover:border-red-400/70 hover:shadow-red-700/25">
              <img
                alt="Muscab Bile Yuusuf professional portrait"
                className="h-[520px] w-full object-cover object-top"
                src={profileImage}
              />
            </div>
            <div className="absolute -left-3 top-12 rounded-xl border border-white/10 bg-white px-5 py-4 text-zinc-950 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-red-500/30 sm:-left-10">
              <p className="text-3xl font-black text-red-600">2025</p>
              <p className="text-xs font-bold uppercase tracking-wide">Graduate</p>
            </div>
            <div className="absolute -right-2 bottom-12 rounded-xl border border-red-500/30 bg-[#13080a] px-5 py-4 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:border-red-400 sm:-right-8">
              <p className="text-3xl font-black text-red-500">SSB</p>
              <p className="text-xs font-bold uppercase tracking-wide text-zinc-300">Internship</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((item) => (
          <div className="portfolio-card p-6" key={item.label}>
            <p className="text-4xl font-black text-red-500">{item.value}</p>
            <p className="mt-2 text-sm font-semibold text-zinc-300">{item.label}</p>
          </div>
        ))}
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="portfolio-card min-h-48 p-6">
            <p className="text-5xl font-black text-white">99+</p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-red-400">
              Finance Tasks
            </p>
          </div>
          <img
            alt="Banking and finance workspace"
            className="h-48 w-full rounded-xl border border-white/10 object-cover transition duration-500 hover:-translate-y-1 hover:border-red-500/60 hover:shadow-2xl hover:shadow-red-950/30"
            src={profileImage}
          />
          <div className="portfolio-card p-6 sm:col-span-2">
            <p className="text-5xl font-black text-red-500">55k</p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-zinc-300">
              Strong commitment to professionalism, integrity, and excellence
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
            Welcome Message
          </p>
          <h2 className="mt-4 text-4xl font-black text-white">Why choose Muscab?</h2>
          <p className="mt-5 leading-8 text-zinc-300">
            Muscab Bile Yuusuf brings a finance-focused mindset, strong
            communication skills, and practical banking exposure. He is a quick
            learner who values accuracy, customer care, teamwork, and reliable
            delivery.
          </p>
          <ul className="mt-6 grid gap-3 text-sm font-semibold text-zinc-200 sm:grid-cols-2">
            {highlights.map((item) => (
              <li className="portfolio-card rounded-lg px-4 py-3" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills" className="border-y border-white/10 bg-[#0d0d10]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
                Featured Skills
              </p>
              <h2 className="mt-4 text-4xl font-black text-white">Core strengths</h2>
            </div>
            <Link className="portfolio-btn" to="/services">
              View Services
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div className="portfolio-card p-5" key={skill}>
                <p className="text-lg font-black text-white">{skill}</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
              Services Preview
            </p>
            <h2 className="mt-4 text-4xl font-black text-white">The finance service process</h2>
          </div>
          <Link className="portfolio-btn portfolio-btn-outline" to="/contact">
            Free Consultation
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              className="portfolio-card group p-6"
              key={service.title}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-500 text-lg font-black text-white shadow-lg shadow-red-950/40 transition duration-300 group-hover:scale-110 group-hover:rotate-6">
                +
              </div>
              <h3 className="text-xl font-black text-white">{service.title}</h3>
              <p className="mt-4 leading-7 text-zinc-400">{service.text}</p>
              <Link className="mt-6 inline-flex text-sm font-black text-red-500" to="/contact">
                Get Service
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="border-y border-white/10 bg-[#0d0d10]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
              Experience Highlights
            </p>
            <h2 className="mt-4 text-4xl font-black text-white">Salaam Somali Bank Internship</h2>
            <p className="mt-5 leading-8 text-zinc-300">
              Practical training in customer service, account opening, customer
              onboarding, documentation, record management, compliance basics,
              and day-to-day banking operations.
            </p>
          </div>

          <div className="space-y-4">
            {['Fast Learner', 'Team Collaboration', 'CRM', 'Financial Services', 'Record Management'].map((item) => (
              <div className="portfolio-card rounded-lg p-5" key={item}>
                <p className="font-black text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {achievements.map((item) => (
            <div className="portfolio-card p-6" key={item}>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-500">
                Latest Achievement
              </p>
              <h3 className="mt-4 text-2xl font-black text-white">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d0d10]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
            Testimonials
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {testimonials.map((item) => (
              <blockquote className="portfolio-card p-6" key={item.name}>
                <p className="text-lg leading-8 text-zinc-200">"{item.quote}"</p>
                <footer className="mt-5 text-sm font-black text-red-500">{item.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="portfolio-card rounded-2xl bg-gradient-to-r from-red-950/60 via-zinc-950 to-zinc-950 p-8 sm:p-12">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-red-400">
            Call To Action
          </p>
          <h2 className="mt-4 text-4xl font-black text-white">Let's work together</h2>
          <p className="mt-4 max-w-2xl leading-8 text-zinc-300">
            Available for work in finance, banking support, customer service,
            research, reporting, Excel work, and administrative services.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="portfolio-btn" to="/contact">
              Contact Me
            </Link>
            <a className="portfolio-btn portfolio-btn-ghost" href={cvFile}>
              Open CV
            </a>
          </div>
        </div>
      </section>

      <div id="certificates" className="sr-only">
        Certificates preview
      </div>
    </div>
  )
}

export default Home
