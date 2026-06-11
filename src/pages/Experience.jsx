import PageSection from '../components/PageSection.jsx'

function Experience() {
  return (
    <PageSection
      description="Practical experience from Salaam Somali Bank with customer service, account opening, documentation, compliance basics, and record management."
      eyebrow="Experience"
      items={[
        { title: 'Salaam Somali Bank', text: 'Banking Intern for 1-2 months, supporting customers and daily banking service activities.' },
        { title: 'Responsibilities', text: 'Customer service, account opening, customer onboarding, documentation, and banking operations.' },
        { title: 'What I Learned', text: 'Banking procedures, customer handling, compliance requirements, teamwork, and practical financial services.' },
        { title: 'Achievements', text: 'Fast learner, strong team collaboration, reliable communication, and practical record management.' },
      ]}
      title="Banking internship and practical finance exposure."
    />
  )
}

export default Experience
