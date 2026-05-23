import React, { useEffect } from 'react';
import "./App.css";
import Navbar from './assets/Components/Navbar';
import Hero from './assets/Components/Hero';
import Programs from './assets/Components/Programs';
import Contact from './assets/Components/Contact';
import Trainers from './assets/Components/Trainers';
import Footer from './assets/Components/Footer';
const App = () => {
  useEffect(()=>{
    const revealElements=document.querySelectorAll(".reveal");
    const handleScroll=()=>{
      revealElements.forEach((ele)=>{
        const top=ele.getBoundingClientRect().top;
        if(top<window.innerHeight-150)ele.classList.add("active");
      });
    };
    window.addEventListener("scroll",handleScroll);
    return ()=>window.removeEventListener("scroll",handleScroll);
  },[])
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Programs/>
      <Trainers/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App