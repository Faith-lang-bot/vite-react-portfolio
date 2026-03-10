import React from 'react';
import './Projects.css';

// array of project objects
// this array is a static array but in real app it could come from an API or database
 const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution with advanced filtering, payment integration, and real-time inventory management.",
    image:  "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBvbmxpbmUlMjBzaG9wcGluZyUyMHdlYnNpdGV8ZW58MXx8fHwxNzcyNjM4NzEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React", "Node.js", "MongoDB", "Stripe"]
  },
  {
    id: 2,
    title: "Design System Dashboard",
    description: "Comprehensive design system with reusable components, documentation, and interactive playground.",
    image: "https://images.unsplash.com/photo-1652715564391-38cc4475b7f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVSSUyMGRhc2hib2FyZCUyMGRlc2lnbiUyMHN5c3RlbSUyMGNvbXBvbmVudHN8ZW58MXx8fHwxNzcyNjM4NzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["TypeScript", "Storybook", "Tailwind CSS"]
  },
  {
    id: 3,
    title: "Mobile App UI Kit",
    description: "Beautiful and functional mobile app interface with smooth animations and intuitive navigation patterns.",
    image: "https://images.unsplash.com/photo-1758786977080-a5e60a3f843c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBzbWFydHBob25lJTIwc2NyZWVufGVufDF8fHx8MTc3MjUzNDIxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Figma", "React Native", "Animation"]
  },
  {
    id: 4,
    title: "Creative Portfolio",
    description: "A stunning portfolio website showcasing creative work with unique interactions and modern aesthetics.",
    image:  "https://images.unsplash.com/photo-1760071744047-5542cbfda184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRmb2xpbyUyMGFydCUyMGRlc2lnbiUyMHdvcmt8ZW58MXx8fHwxNzcyNjM4NzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Next.js", "Framer Motion", "WebGL"]
  },
  {
    id: 5,
    title: "Brand Identity System",
    description: "Complete brand identity including logo design, color palette, typography, and brand guidelines.",
    image: "https://images.unsplash.com/photo-1762787863004-767d5d7eac07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwbG9nbyUyMGRlc2lnbiUyMGJyYW5kaW5nfGVufDF8fHx8MTc3MjYzODcxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Branding", "Adobe Suite", "Design"]
  },
  {
    id: 6,
    title: "Analytics Dashboard",
    description: "Data visualization dashboard with real-time analytics, charts, and comprehensive reporting features.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwY2hhcnRzJTIwZ3JhcGhzfGVufDF8fHx8MTc3MjYzODcxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React", "D3.js", "TypeScript"]
  }
];


const Projects = () => {
  return (
    <section id="projects-section" className="projects-section">
      <div className="projects-header">
        <h1>Featured Projects</h1>
        <p>A selection of recent work showcasing design and development expertise</p>
      </div>

      <div className="projects-grid">
        {/* loops through each project in the projects array */}
        {projects.map((project) => (
          // unique identifier to optimize rendering of lists
          <div key={project.id} className="project-card">
            <div className="project-image-container">
              {/* displays the projects image */}
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              {/* displays the projects description and title */}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {/* loops through the tags array to display each technology */}
                {project.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;