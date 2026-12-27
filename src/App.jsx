import Masthead from './components/Masthead'
import Hero from './components/Hero'
import Proof from './components/Proof'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Exhibits from './components/Exhibits'
import WriteUps from './components/WriteUps'
import Education from './components/Education'
import Footer from './components/Footer'

import NotFound from './components/NotFound'

function App({ path }) {
  if (path !== '/' && path !== '/index.html') {
    return <NotFound />
  }

  return (
    <div className="wrap">
      <Masthead />
      <div className="intro">
        <Hero />
        <Proof />
      </div>
      <WriteUps />
      <Exhibits />
      <Experience />
      <Skills />
      <Education />
      <Footer />
    </div>
  )
}

export default App
