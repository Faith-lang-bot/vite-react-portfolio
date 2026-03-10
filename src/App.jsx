import Hero from './Components/Hero.jsx';
import About from './Components/About.jsx';
import Skills from './Components/Skills.jsx';
import Projects from './Components/Projects.jsx';
import Contact from './Components/Contact.jsx';
import Footer from './Components/Footer.jsx';

function App() {
  const skillsData = [
    {
      title: "Frontend Development",
      description: "React, TypeScript, Next.js, Tailwind, CSS",
      color: "#4DA1FF",
      icon: "Code2"
    },
    {
      title: "UI/UX Design",
      description: "Figma, Adobe XD, User Research, Prototyping",
      color: "#A03BFF",
      icon: "Palette"
    },
    {
      title: "Responsive Design",
      description: "Mobile-first approach, Cross-browser compatibility",
      color: "#00C853",
      icon: "Smartphone"
    },
    {
      title: "Backend Integration",
      description: "RESTful APIs, GraphQL, Node.js",
      color: "#FF5722",
      icon: "Database"
    },
    {
      title: "Web Standards",
      description: "Accessibility, SEO, Performance optimization",
      color: "#536DFE",
      icon: "Globe"
    },
    {
      title: "Modern Tools",
      description: "Git, CI/CD, Testing, Agile methodologies",
      color: "#FFC107",
      icon: "Zap"
    },
  ];

  return (
    <>
      <Hero />
      <About />
      <Skills skills={skillsData} />
      <Projects/>
      <Contact />
      <Footer />
    </>
  );
}

export default App;