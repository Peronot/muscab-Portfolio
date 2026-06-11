import { BarChart3, BriefcaseBusiness, Calculator, ClipboardList, X } from 'lucide-react'
import { useState } from 'react'

const skills = [
  ['Excel', '90%'],
  ['Finance', '85%'],
  ['Banking', '80%'],
  ['Communication', '90%'],
  ['Customer Service', '88%'],
  ['Data Analysis', '82%'],
]

const financeDetails = [
  {
    icon: BarChart3,
    title: 'Financial Analysis',
    text: 'Analyze income, expenses, trends, and performance to support better decisions.',
  },
  {
    icon: Calculator,
    title: 'Budget Preparation',
    text: 'Prepare organized budgets, spending plans, and basic financial forecasts.',
  },
  {
    icon: ClipboardList,
    title: 'Financial Reporting',
    text: 'Create clear reports, summaries, and Excel-based finance documentation.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Risk Management',
    text: 'Identify basic financial risks and support practical control recommendations.',
  },
]

function Skills() {
  const [isFinanceOpen, setIsFinanceOpen] = useState(false)

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">Skills</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
          Technical and soft skills.
        </h1>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skills.map(([name, value]) => {
            const isFinance = name === 'Finance'

            return (
              <div className="portfolio-card group p-6" key={name}>
                <div className="flex items-start justify-between gap-4 text-sm font-black text-white">
                  <div>
                    <span className="text-2xl">{name}</span>
                    {isFinance ? (
                      <p className="mt-2 max-w-md text-sm font-medium leading-6 text-zinc-400">
                        Financial analysis, reporting, budgeting, and risk management.
                      </p>
                    ) : null}
                  </div>
                  <span className="text-2xl text-red-500">{value}</span>
                </div>

                <div className="mt-7 h-6 overflow-hidden rounded-full bg-white/10 p-1">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-500 to-rose-400"
                    style={{ width: value }}
                  />
                </div>

                {isFinance ? (
                  <button
                    className="portfolio-btn mt-6 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                    onClick={() => setIsFinanceOpen(true)}
                    type="button"
                  >
                    View Finance Details
                  </button>
                ) : null}
              </div>
            )
          })}
        </div>
      </section>

      {isFinanceOpen ? (
        <div
          aria-labelledby="finance-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-md"
          role="dialog"
        >
          <div className="portfolio-card max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
                  Finance Skill
                </p>
                <h2 id="finance-modal-title" className="mt-3 text-3xl font-black text-white sm:text-4xl">
                  Finance Experience & Services
                </h2>
                <p className="mt-4 max-w-2xl leading-7 text-zinc-300">
                  Muscab can support finance tasks through academic Banking and
                  Finance knowledge, practical banking internship experience,
                  Excel reporting, and organized documentation.
                </p>
              </div>

              <button
                aria-label="Close finance details"
                className="social-icon-link shrink-0"
                onClick={() => setIsFinanceOpen(false)}
                type="button"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {financeDetails.map((item) => {
                const Icon = item.icon

                return (
                  <article className="rounded-xl border border-white/10 bg-white/[0.04] p-5" key={item.title}>
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-950/40">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-black text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-zinc-400">{item.text}</p>
                  </article>
                )
              })}
            </div>

            <form className="mt-8 rounded-2xl border border-red-500/20 bg-red-950/15 p-5">
              <h3 className="text-xl font-black text-white">Finance Request Form</h3>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <input className="contact-input" placeholder="Full Name" type="text" />
                <input className="contact-input" placeholder="Email Address" type="email" />
                <select className="contact-input">
                  <option>Financial Analysis</option>
                  <option>Budget Preparation</option>
                  <option>Financial Reporting</option>
                  <option>Risk Management</option>
                </select>
                <input className="contact-input" placeholder="Project Timeline" type="text" />
              </div>

              <textarea
                className="contact-input mt-4 min-h-32 resize-none"
                placeholder="Write finance task details..."
              />

              <div className="mt-5 flex flex-wrap gap-3">
                <button className="portfolio-btn" type="button">
                  Send Request
                </button>
                <button
                  className="portfolio-btn portfolio-btn-ghost"
                  onClick={() => setIsFinanceOpen(false)}
                  type="button"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default Skills
