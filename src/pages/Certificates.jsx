import PageSection from '../components/PageSection.jsx'

function Certificates() {
  return (
    <PageSection
      description="Certificates and future certifications connected to banking, accounting, and financial analysis."
      eyebrow="Certificates"
      items={[
        { title: 'Academic Certificates', text: 'Degree and academic records from Somali International University.' },
        { title: 'Training Certificates', text: 'Training programs, workshops, and practical learning certificates.' },
        { title: 'Internship Certificate', text: 'Salaam Somali Bank internship certificate and professional training evidence.' },
        { title: 'Future Certifications', text: 'ACCA, CFA, FMVA, and additional finance certificates planned for career growth.' },
      ]}
      title="Certificates and professional development."
    />
  )
}

export default Certificates
