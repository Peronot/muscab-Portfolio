import PageSection from '../components/PageSection.jsx'

function About() {
  return (
    <PageSection
      description="Muscab Bile Yuusuf is a Banking and Finance graduate who is passionate about banking operations, financial services, customer care, and professional growth."
      eyebrow="About Me"
      items={[
        { title: 'Personal Introduction', text: 'Full name: Muscab Bile Yuusuf. Location: Mogadishu, Somalia. Nationality: Somali.' },
        { title: 'Professional Summary', text: 'Banking and Finance graduate from Somali International University with internship experience at Salaam Somali Bank.' },
        { title: 'Mission', text: 'To deliver accurate, reliable, and ethical finance support for clients and organizations.' },
        { title: 'Vision', text: 'To become a strong finance professional with advanced banking, accounting, and investment knowledge.' },
        { title: 'Core Values', text: 'Integrity, professionalism, excellence, accountability, and continuous learning.' },
        { title: 'Strengths', text: 'Leadership, communication, teamwork, problem solving, and time management.' },
      ]}
      title="A disciplined finance professional ready to grow."
    />
  )
}

export default About
