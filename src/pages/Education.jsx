import PageSection from '../components/PageSection.jsx'

function Education() {
  return (
    <PageSection
      description="Academic background focused on banking, finance, accounting, economics, risk management, and investment."
      eyebrow="Education"
      items={[
        { title: 'Degree Information', text: 'Bachelor of Banking and Finance, Somali International University, Graduation Year: 2025.' },
        { title: 'Major Subjects', text: 'Financial Accounting, Management Accounting, Economics, Banking Operations, Risk Management, and Investment.' },
        { title: 'Academic Projects', text: 'University finance projects, final year research, case studies, and practical reporting work.' },
        { title: 'Certificates', text: 'Academic certificates, training certificates, internship certificate, and online learning records.' },
        { title: 'Future Education', text: 'Plans include ACCA, master’s degree, and professional finance certifications.' },
      ]}
      title="Bachelor of Banking & Finance."
    />
  )
}

export default Education
