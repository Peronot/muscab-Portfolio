import PageSection from '../components/PageSection.jsx'

function Projects() {
  return (
    <PageSection
      description="A clean portfolio area for university projects, finance projects, research work, and case studies."
      eyebrow="Projects"
      items={[
        { title: 'University Projects', text: 'Coursework and academic finance projects completed during Banking and Finance studies.' },
        { title: 'Finance Projects', text: 'Financial reporting, budgeting, analysis, and Excel-based finance practice.' },
        { title: 'Research Projects', text: 'Research papers, case studies, and banking or finance related investigation work.' },
        { title: 'Portfolio Gallery', text: 'A future gallery section for project screenshots, documents, and work samples.' },
      ]}
      title="Projects and research work."
    />
  )
}

export default Projects
