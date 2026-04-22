import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Aluminisearch from './pages/Aluminisearch'
import Connect from './pages/Connect'
import Contact from './pages/Contact'
import Gallary from './pages/Gallary'
import GalleryAlbum from './pages/GalleryAlbum'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

const SiteLayout = ({ children, currentUser, onLogout }) => {
  return (
    <div className="min-h-screen bg-[var(--color-mist)] text-[var(--color-ink)]">
      <Navbar currentUser={currentUser} onLogout={onLogout} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

const App = () => {
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const savedUser = window.localStorage.getItem('alumniPortalUser')

    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser))
      } catch {
        window.localStorage.removeItem('alumniPortalUser')
      }
    }
  }, [])

  const handleLogin = (user) => {
    setCurrentUser(user)
    window.localStorage.setItem('alumniPortalUser', JSON.stringify(user))
  }

  const handleLogout = () => {
    setCurrentUser(null)
    window.localStorage.removeItem('alumniPortalUser')
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <Home />
          </SiteLayout>
        }
      />
      <Route
        path="/login"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <LoginPage onLogin={handleLogin} currentUser={currentUser} />
          </SiteLayout>
        }
      />
      <Route
        path="/register"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <RegisterPage />
          </SiteLayout>
        }
      />
      <Route
        path="/search"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <Aluminisearch />
          </SiteLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <Contact />
          </SiteLayout>
        }
      />
      <Route
        path="/connect"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <Connect />
          </SiteLayout>
        }
      />
      <Route
        path="/gallery"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <Gallary />
          </SiteLayout>
        }
      />
      <Route
        path="/gallery/:citySlug"
        element={
          <SiteLayout currentUser={currentUser} onLogout={handleLogout}>
            <GalleryAlbum />
          </SiteLayout>
        }
      />
    </Routes>
  )
}

export default App
