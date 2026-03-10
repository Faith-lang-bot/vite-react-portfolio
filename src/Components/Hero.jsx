import React from 'react'
import './Hero.css'

function Hero() {

  

  function handleInputChange(){
    // getElementById("contact") → finds your contact section
    // scrolls smoothly instead of jumping instantly
    const contactSection = document.getElementById("contact");
    contactSection.scrollIntoView({behavior: "smooth"});

  }

   function handleProjectChange(){
    // getElementById("contact") → finds your contact section
    // scrolls smoothly instead of jumping instantly
    const contactSection = document.getElementById("projects-section");
    contactSection.scrollIntoView({behavior: "smooth"});

  }

  return (
    <section className='hero'>
    <div className='hero-content'>
      <h1>Creative Designer & <br/> Developer</h1>

      <p>Crafting beautiful digital experiences<br/>
      with a focus on user-centered design<br/>
      and modern web technologies
      </p>

      <div className='hero-buttons'>
      <button onClick={handleProjectChange} className='btn-primary'>View My Work</button>
      <button onClick={handleInputChange} className='btn-secondary'>Contact Me</button>
    </div>
        
    </div>
    </section>
  );
}

export default Hero;