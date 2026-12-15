import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Senior GIS & Geospatial Solutions Engineer",
    company: "Edge-Pro Company",
    period: "January 2024 - Present",
    highlights: [
      "Leading the implementation and delivery of geospatial solutions for 15+ governmental and private-sector clients",
      "Designing and supporting enterprise GIS workflows using M.App Enterprise, spatial databases, web GIS components, and geospatial services",
      "Developing and integrating GIS web applications using Leaflet, PostgreSQL, SQL, HTML, CSS, JavaScript, and Python where applicable",
      "Integrating remote sensing data and spatial analysis workflows to support operational and planning requirements",
      "Automating spatial data processing and ETL activities, contributing to a reported 60% reduction in processing time",
    ],
  },
  {
    title: "GIS Team Leader",
    company: "Edge-Pro Company",
    period: "January 2020 - January 2024",
    highlights: [
      "Led the GIS team and supervised 8+ team members across multiple concurrent projects",
      "Coordinated technical delivery, task allocation, stakeholder communication, and quality assurance for 20+ projects",
      "Supported the delivery of GIS dashboards, spatial databases, web applications, and mobile GIS solutions",
      "Established and applied quality-control practices to improve consistency and delivery efficiency",
    ],
  },
  {
    title: "GIS Specialist",
    company: "Edge-Pro Company",
    period: "March 2019 - January 2020",
    highlights: [
      "Performed spatial data analysis, map production, cartographic preparation, and GIS data processing",
      "Prepared and maintained GIS layers according to project mapping requirements and standards",
      "Performed spatial data validation, quality control, and consistency checks",
    ],
  },
  {
    title: "Remote Sensing Specialist",
    company: "Edge-Pro Company",
    period: "March 2018 - October 2018",
    highlights: [
      "Performed satellite-image classification and land-use analysis",
      "Conducted remote sensing change-detection analysis for urban planning and spatial assessment tasks",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container px-4 md:px-6">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="w-8 h-8 text-primary" />
          <h2 className="section-title mb-0">Professional Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background md:-translate-x-1/2 glow-effect" />

                {/* Content */}
                <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div 
                    className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`flex items-center gap-2 text-primary mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-muted-foreground mb-4">{exp.company}</p>
                    <ul className={`space-y-2 text-sm text-muted-foreground ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className={`flex items-start gap-2 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                          <span className="text-accent mt-1.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
