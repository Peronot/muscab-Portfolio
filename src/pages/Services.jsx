import PageSection from '../components/PageSection.jsx'

function Services() {
  return (
    <PageSection
      description="Professional support for finance, banking, documentation, reporting, Excel work, and research assistance."
      eyebrow="Services"
      items={[
        { title: 'Financial Analysis', text: 'Budget preparation, financial reporting, and clear analysis for better business decisions.' },
        { title: 'Banking Services', text: 'Banking consultation, customer service support, account opening guidance, and documentation.' },
        { title: 'Administrative Services', text: 'Data entry, documentation, report writing, office administration, and record management.' },
        { title: 'Freelance Services', text: 'Excel work, research assistance, finance summaries, and business support tasks.' },
        { title: 'Service Process', text: 'Consultation, planning, implementation, review, and delivery.' },
      ]}
      title="Finance and banking support services."
    />
  )
}

export default Services
