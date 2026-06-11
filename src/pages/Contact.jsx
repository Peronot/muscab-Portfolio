function Contact() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">Contact</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
          Available for work.
        </h1>
        <div className="mt-8 space-y-4 text-zinc-300">
          <p>Phone: +252 61 4386457</p>
          <p>Email: muscabfunny@gmail.com</p>
          <p>Location: Mogadishu, Somalia</p>
          <p className="font-black text-red-500">Available for Work</p>
        </div>
      </div>

      <form className="portfolio-card p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="contact-input" placeholder="Full Name" type="text" />
          <input className="contact-input" placeholder="Email Address" type="email" />
        </div>
        <input className="contact-input mt-4" placeholder="Subject" type="text" />
        <textarea className="contact-input mt-4 min-h-40 resize-none" placeholder="Message" />
        <button className="portfolio-btn mt-5 bg-red-600 text-white hover:bg-red-500" type="button">
          Send Message
        </button>
      </form>
    </section>
  )
}

export default Contact
