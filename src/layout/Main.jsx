import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Resume from "../components/Resume";
import Services from "../components/Service";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
const Main = () => {
  return (
    <>
        {/* <Header/> */}
        <main class="main">
          <Hero/>
          <About/>
          <Skills/>
          <Resume/>
          <Services/>
          <Projects/>
          <Contact/>
        </main>
        {/* <Footer/> */}
    </>
  )
}

export default Main
