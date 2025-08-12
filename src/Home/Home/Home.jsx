import React from 'react'
import Banner from '../Banner/Banner'
import AboutMe from '../AboutMe/AboutMe'
import Experience from '../Experience/Experience'
import Education from '../Education/Education'
import Skills from '../Skills/Skills'
import Projects from '../Projects/Projects'
import Contact from '../Contact/Contact'

export default function Home() {
  return (
     <div>
        <div id="home">
          <Banner />
        </div>
        <div id="about">
          <AboutMe />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="education">
          <Education />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="contact">
          <Contact />
        </div>
    </div>
  )
}
