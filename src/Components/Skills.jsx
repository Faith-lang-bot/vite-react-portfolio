import React from "react";
// imports icons from the lucide react icon library
import { Code2, Palette, Smartphone, Database, Globe, Zap } from "lucide-react";
import "./Skills.css";

// Creates an object mapping icon names to the imported icon components.
const iconMap = { Code2, Palette, Smartphone, Database, Globe, Zap };

function Skills({ skills }) {
  return (
    <section className="skills-section">
      <h1>Skills & Expertise</h1>
      <p className="skills-description">
        A comprehensive skill set spanning design and development to bring ideas to life
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          // Dynamically selects the correct icon component from iconMap using the icon property of the skill object.
          const Icon = iconMap[skill.icon];
          return (
            <div className="skill-card" key={index}>
              {/* style={{ backgroundColor: skill.color }} – Sets the icon background dynamically based on skill.color. */}
              <div className="skill-icon" style={{ backgroundColor: skill.color }}>
                {/* <Icon size={28} color="white" /> – Renders the selected Lucide icon with size 28px and white color. */}
                <Icon size={28} color="white" />
              </div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;