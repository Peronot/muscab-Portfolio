function PageSection({ eyebrow, title, description, items = [] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.3em] text-red-500">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-4xl text-4xl font-black text-white sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-5 max-w-3xl leading-8 text-zinc-300">{description}</p>
      ) : null}

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            className="portfolio-card p-6"
            key={item.title}
          >
            <h2 className="text-xl font-black text-white">{item.title}</h2>
            <p className="mt-4 leading-7 text-zinc-400">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PageSection
