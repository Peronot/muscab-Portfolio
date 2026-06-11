import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.resolve(__dirname, '..')
const outputPath = path.join(root, 'src/assets/Muscab_Bile_Yuusuf_Professional_CV.pdf')
const photoPath = path.join(root, 'src/assets/muscab.jpeg')

const doc = new PDFDocument({
  size: 'A4',
  margin: 0,
  info: {
    Title: 'Muscab Bile Yuusuf Professional CV',
    Author: 'Muscab Bile Yuusuf',
    Subject: 'Banking and Finance CV',
  },
})

doc.pipe(fs.createWriteStream(outputPath))

const pageWidth = 595.28
const pageHeight = 841.89
const sidebarWidth = 195
const navy = '#202733'
const red = '#dc2626'
const text = '#111827'
const muted = '#4b5563'
const line = '#e5e7eb'
const white = '#ffffff'

const leftX = 24
const mainX = sidebarWidth + 28
const mainW = pageWidth - mainX - 32

function sidebarBackground() {
  doc.rect(0, 0, sidebarWidth, pageHeight).fill(navy)
}

function addPhoto(y) {
  const size = 120
  const x = (sidebarWidth - size) / 2

  doc.save()
  doc.circle(x + size / 2, y + size / 2, size / 2).clip()
  doc.image(photoPath, x, y, { width: size, height: size, cover: [size, size], align: 'center', valign: 'top' })
  doc.restore()

  doc.circle(x + size / 2, y + size / 2, size / 2).lineWidth(3).stroke(white)
}

function sidebarTitle(textValue, y) {
  doc.fillColor(white).font('Helvetica-Bold').fontSize(12).text(textValue, leftX, y)
  doc.moveTo(leftX, y + 18).lineTo(sidebarWidth - leftX, y + 18).lineWidth(1).stroke('#465160')
  return y + 30
}

function sidebarLine(textValue, y, options = {}) {
  doc.fillColor(options.color || '#d1d5db').font(options.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(options.size || 8.5)
  doc.text(textValue, leftX, y, { width: sidebarWidth - leftX * 2, lineGap: 2 })
  return doc.y + 6
}

function sidebarBullet(textValue, y) {
  doc.fillColor(red).circle(leftX + 2.5, y + 4, 1.6).fill()
  doc.fillColor('#e5e7eb').font('Helvetica').fontSize(8.2).text(textValue, leftX + 10, y, {
    width: sidebarWidth - leftX * 2 - 10,
    lineGap: 1,
  })
  return doc.y + 4
}

function sectionTitle(title, y) {
  doc.fillColor(text).font('Helvetica-Bold').fontSize(14).text(title.toUpperCase(), mainX, y)
  doc.moveTo(mainX, y + 20).lineTo(mainX + mainW, y + 20).lineWidth(1).stroke(line)
  doc.moveTo(mainX, y + 20).lineTo(mainX + 46, y + 20).lineWidth(2).stroke(red)
  return y + 30
}

function paragraph(textValue, y, options = {}) {
  doc.fillColor(options.color || muted).font(options.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(options.size || 8.8)
  doc.text(textValue, mainX, y, {
    width: mainW,
    lineGap: options.lineGap ?? 2,
  })
  return doc.y + (options.after ?? 8)
}

function bullet(textValue, y) {
  doc.fillColor(red).circle(mainX + 3, y + 5, 2).fill()
  doc.fillColor(muted).font('Helvetica').fontSize(8.6).text(textValue, mainX + 12, y, {
    width: mainW - 12,
    lineGap: 1.5,
  })
  return doc.y + 4
}

function twoColumnBullets(items, y) {
  const gap = 14
  const colW = (mainW - gap) / 2

  items.forEach((item, index) => {
    const col = index % 2
    const row = Math.floor(index / 2)
    const x = mainX + col * (colW + gap)
    const itemY = y + row * 18

    doc.fillColor(red).circle(x + 3, itemY + 5, 2).fill()
    doc.fillColor(muted).font('Helvetica').fontSize(8.4).text(item, x + 12, itemY, { width: colW - 12 })
  })

  return y + Math.ceil(items.length / 2) * 18 + 8
}

function job(title, company, date, y) {
  doc.fillColor(text).font('Helvetica-Bold').fontSize(10).text(title, mainX, y, { width: mainW - 100 })
  doc.fillColor(text).font('Helvetica').fontSize(8).text(date, mainX + mainW - 100, y + 1, {
    width: 100,
    align: 'right',
  })
  doc.fillColor(muted).font('Helvetica-Bold').fontSize(8.6).text(company, mainX, y + 13)
  return y + 30
}

function addPage() {
  doc.addPage({ margin: 0 })
  sidebarBackground()
  doc.fillColor('#f9fafb').rect(sidebarWidth, 0, pageWidth - sidebarWidth, pageHeight).fill()
}

sidebarBackground()
doc.fillColor('#f9fafb').rect(sidebarWidth, 0, pageWidth - sidebarWidth, pageHeight).fill()
addPhoto(32)

let y = 170
doc.fillColor(white).font('Helvetica-Bold').fontSize(22).text('Muscab Bile', leftX, y, {
  width: sidebarWidth - leftX * 2,
  align: 'center',
})
y = doc.y + 2
doc.fillColor(white).font('Helvetica-Bold').fontSize(22).text('Yuusuf', leftX, y, {
  width: sidebarWidth - leftX * 2,
  align: 'center',
})
y = doc.y + 5
doc.fillColor('#f87171').font('Helvetica').fontSize(10).text('Banking & Finance Graduate', leftX, y, {
  width: sidebarWidth - leftX * 2,
  align: 'center',
})

y = sidebarTitle('CONTACT', 255)
y = sidebarLine('Phone: +252 61 4386457', y)
y = sidebarLine('Email: muscabfunny@gmail.com', y)
y = sidebarLine('Location: Mogadishu, Somalia', y)
y = sidebarLine('LinkedIn: linkedin.com/in/muscabbile', y)
y = sidebarLine('Portfolio: www.muscabbile.com', y)

y = sidebarTitle('PROFILE SNAPSHOT', y + 10)
y = sidebarBullet('Banking & Finance Graduate', y)
y = sidebarBullet('Internship at Salaam Somali Bank', y)
y = sidebarBullet('Customer Service Experience', y)
y = sidebarBullet('Financial Analysis Skills', y)
y = sidebarBullet('Based in Mogadishu, Somalia', y)

y = sidebarTitle('SOFTWARE SKILLS', y + 10)
y = sidebarBullet('Microsoft Excel - Advanced', y)
y = sidebarBullet('Microsoft Word', y)
y = sidebarBullet('Microsoft PowerPoint', y)
y = sidebarBullet('Google Workspace', y)
y = sidebarBullet('Data Entry Systems', y)

y = sidebarTitle('LANGUAGES', y + 10)
y = sidebarBullet('Somali - Native', y)
y = sidebarBullet('English - Professional Working Proficiency', y)
y = sidebarBullet('Arabic - Basic', y)

y = sidebarTitle('INTERESTS', y + 10)
y = sidebarBullet('Banking Industry', y)
y = sidebarBullet('Financial Markets', y)
y = sidebarBullet('Accounting', y)
y = sidebarBullet('Technology', y)
y = sidebarBullet('Business Development', y)

let mainY = 40
doc.fillColor(text).font('Helvetica-Bold').fontSize(22).text('MUSCAB BILE YUUSUF', mainX, mainY)
doc.fillColor(red).font('Helvetica-Bold').fontSize(10).text('BANKING AND FINANCE GRADUATE', mainX, mainY + 27)
mainY = 92

mainY = sectionTitle('Profile', mainY)
mainY = paragraph(
  'Dedicated and ambitious Banking and Finance graduate from Somali International University (SIU), graduated in 2025. Completed internship training at Salaam Somali Bank and gained practical experience in customer service, banking operations, account management, documentation, and financial services. Strong communicator with analytical thinking, problem-solving ability, professionalism, integrity, and excellence.',
  mainY,
)

mainY = sectionTitle('Career Objective', mainY)
mainY = paragraph(
  'Seeking an opportunity in banking, finance, accounting, or business administration where I can apply my academic knowledge and practical banking experience while continuing to grow professionally.',
  mainY,
)

mainY = sectionTitle('Key Competencies', mainY)
mainY = twoColumnBullets(
  [
    'Financial Analysis',
    'Customer Relationship Management',
    'Banking Operations',
    'Risk Assessment',
    'Business Communication',
    'Account Opening Procedures',
    'KYC and Customer Onboarding',
    'Record Management',
  ],
  mainY,
)

mainY = sectionTitle('Work Experience', mainY)
mainY = job('Banking Intern', 'Salaam Somali Bank', '2025 | 1-2 Months', mainY)
;[
  'Assisted customers with banking services, inquiries, and general customer service support.',
  'Supported customer account opening, KYC procedures, and customer onboarding activities.',
  'Reviewed banking documentation and helped maintain organized customer records.',
  'Supported daily banking operations while learning policies, compliance requirements, and operational procedures.',
  'Worked closely with banking staff to deliver reliable service and strengthen practical financial services skills.',
].forEach((item) => {
  mainY = bullet(item, mainY)
})

mainY = sectionTitle('Education', mainY + 4)
doc.fillColor(text).font('Helvetica-Bold').fontSize(10).text('Bachelor of Banking and Finance', mainX, mainY)
doc.fillColor(muted).font('Helvetica').fontSize(8.8).text('Somali International University (SIU)', mainX, mainY + 14)
doc.fillColor(muted).font('Helvetica').fontSize(8.8).text('Graduation Year: 2025', mainX, mainY + 28)
mainY += 48

mainY = sectionTitle('Achievements', mainY)
;[
  "Completed Banking Internship at Salaam Somali Bank.",
  "Graduated with Bachelor's Degree in Banking and Finance.",
  'Participated in university finance projects and research work.',
].forEach((item) => {
  mainY = bullet(item, mainY)
})

addPage()
let page2Y = 40

page2Y = sectionTitle('Projects', page2Y)
;[
  'Financial Analysis Project - prepared academic analysis using finance concepts and reporting structure.',
  'Banking Operations Case Study - reviewed practical banking procedures, customer handling, and documentation.',
  'Risk Management Research - studied basic risk identification, assessment, and banking control practices.',
].forEach((item) => {
  page2Y = bullet(item, page2Y)
})

page2Y = sectionTitle('Certifications', page2Y + 6)
;[
  'Microsoft Excel Certificate - planned / in progress.',
  'Financial Analysis Certificate - planned / in progress.',
  'Banking Training Certificates - internship and professional training records.',
  'ACCA Foundations - future professional development plan.',
].forEach((item) => {
  page2Y = bullet(item, page2Y)
})

page2Y = sectionTitle('Banking & Professional Skills', page2Y + 6)
page2Y = twoColumnBullets(
  [
    'Customer Service Excellence',
    'Banking Operations',
    'Credit and Loan Fundamentals',
    'Financial Analysis',
    'Risk Management Basics',
    'CRM',
    'Sales and Marketing',
    'Report Writing',
    'Teamwork and Leadership',
    'Time Management',
  ],
  page2Y,
)

page2Y = sectionTitle('Volunteer Experience', page2Y + 6)
;[
  'Community Work - available to support education, youth, and local development activities.',
  'University Clubs - open to finance, business, leadership, and research activities.',
  'NGO Activities - interested in administrative, finance support, and documentation roles.',
].forEach((item) => {
  page2Y = bullet(item, page2Y)
})

page2Y = sectionTitle('Personal Attributes', page2Y + 6)
page2Y = paragraph(
  'Honest, responsible, goal-oriented, self-motivated, quick learner, professional, reliable, hardworking, and committed to continuous improvement.',
  page2Y,
)

page2Y = sectionTitle('References', page2Y)
;[
  'University Lecturer - available upon request.',
  'Internship Supervisor - available upon request.',
].forEach((item) => {
  page2Y = bullet(item, page2Y)
})

let side2Y = 40
side2Y = sidebarTitle('QUICK DETAILS', side2Y)
side2Y = sidebarLine('Gender: Male', side2Y)
side2Y = sidebarLine('Year of Birth: 2003', side2Y)
side2Y = sidebarLine('Nationality: Somali', side2Y)
side2Y = sidebarLine('Availability: Available for Work', side2Y, { color: '#fca5a5', bold: true })

side2Y = sidebarTitle('CORE VALUES', side2Y + 12)
side2Y = sidebarBullet('Integrity', side2Y)
side2Y = sidebarBullet('Professionalism', side2Y)
side2Y = sidebarBullet('Excellence', side2Y)
side2Y = sidebarBullet('Accountability', side2Y)

side2Y = sidebarTitle('CAREER AREAS', side2Y + 12)
side2Y = sidebarBullet('Banking', side2Y)
side2Y = sidebarBullet('Finance', side2Y)
side2Y = sidebarBullet('Accounting', side2Y)
side2Y = sidebarBullet('Business Administration', side2Y)
side2Y = sidebarBullet('Customer Service', side2Y)

doc.end()
