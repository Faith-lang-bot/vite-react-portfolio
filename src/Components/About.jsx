import React from 'react'
import './About.css'
import image_icon from '/src/assets/profile6.jpg'

function About() {
  return (

    <section className='about'>

      <h1 className='about-title'>About Me</h1>

    <div className='about-content'>

<div className='about-image'>
      <img src={image_icon} alt=''/>
      </div>

<div className='about-text'>
      <p>Hi! I'm a passionate designer and developer with over 5
        years of experience creating digital products that people
        love to use.</p>

        <p>
        I specialize in UI/UX design, front-end development, and
        building responsive web applications. My approach
        combines creativity with technical expertise to deliver
        solutions that are both beautiful and functional.
        </p>

        <p>
        When I'm not coding or designing, you can find me<br/>
        exploring new design trends, contributing to open-source<br/>
        projects, or sharing knowledge with the creative community.
        </p>
</div>
</div>

        <div className='about-stats'>
          <div className='stat'>
            <h2>50+</h2>
          <p>Projects Completed</p>
        </div>

         <div className='stat'>
          <h2>30+</h2>
          <p>Happy Clients</p>
        </div>

         <div className='stat'>
          <h2>5+</h2>
          <p>Years Experience</p>
        </div>
        
    </div>
    </section>

  );

}

export default About;