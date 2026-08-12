import {Draggable} from "gsap/Draggable";
import gsap from "gsap";
import React from 'react'

import { NavBar, Welcome, Dock } from "#components";
import { Safari, Terminal, Resume, Finder, Text, Image, Contact } from "#windows";

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <NavBar />
      <Welcome />
      <Dock />
      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />

    </main>
  )
}

export default App