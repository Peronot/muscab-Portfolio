import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'

function AppLayout({ children }) {
  return (
    <div className="site-shell min-h-screen text-white">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export default AppLayout
