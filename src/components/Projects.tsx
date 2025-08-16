import { ExternalLink, Github, Code, Database, Globe, Brain } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Online Quiz Web Application",
      description: "A comprehensive full-stack quiz platform with real-time scoring, progress tracking, and user management. Built with modern web technologies for optimal performance and user experience.",
      longDescription: "This MERN stack application provides a complete quiz management system with features like user authentication, real-time scoring, progress tracking, and administrative controls. The platform supports multiple question types and provides detailed analytics.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "JavaScript", "REST APIs"],
      category: "Full-Stack Development",
      icon: <Globe className="w-8 h-8" />,
      features: [
        "User authentication and authorization",
        "Real-time quiz scoring system",
        "Progress tracking and analytics",
        "Admin panel for quiz management",
        "Responsive design for all devices",
        "RESTful API architecture"
      ],
      gradient: "from-primary to-primary-glow",
    },
    {
      title: "Personalized Medicine Recommendation System",
      description: "An AI-powered system that provides personalized treatment recommendations based on patient data and medical history using advanced machine learning algorithms.",
      longDescription: "This machine learning project analyzes patient data, medical history, and various health parameters to recommend personalized treatment options. The system uses ensemble methods and feature engineering to improve recommendation accuracy.",
      technologies: ["Python", "scikit-learn", "pandas", "NumPy", "Machine Learning", "Data Analysis"],
      category: "Machine Learning",
      icon: <Brain className="w-8 h-8" />,
      features: [
        "Patient data analysis and preprocessing",
        "ML-based recommendation engine",
        "Personalized treatment suggestions",
        "Data visualization and insights",
        "Model performance optimization",
        "Healthcare data security compliance"
      ],
      gradient: "from-accent to-accent-glow",
    },
    {
      title: "Online Student Attendance Portal",
      description: "A secure web-based attendance management system with MySQL backend, providing efficient tracking and reporting capabilities for educational institutions.",
      longDescription: "This web application streamlines attendance management for educational institutions with features like student registration, attendance marking, report generation, and data analytics. The system ensures data security and provides intuitive interfaces for both students and administrators.",
      technologies: ["HTML", "CSS", "JavaScript", "MySQL", "PHP", "Web Development"],
      category: "Web Development",
      icon: <Database className="w-8 h-8" />,
      features: [
        "Student registration and management",
        "Attendance tracking system",
        "Automated report generation",
        "Secure MySQL database",
        "Admin dashboard with analytics",
        "Mobile-responsive design"
      ],
      gradient: "from-primary-glow to-accent",
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of innovative projects demonstrating expertise in full-stack development, 
            machine learning, and modern web technologies.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`card-glow group ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:text-right' : ''
              }`}>
                {/* Project Content */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${project.gradient}`}>
                        <div className="text-white">
                          {project.icon}
                        </div>
                      </div>
                      <div>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-bold group-hover:text-gradient transition-all duration-300">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <p className="text-foreground/80 leading-relaxed">
                      {project.longDescription}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold mb-3 text-primary">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium
                                   hover:bg-accent/20 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="flex gap-4">
                    <button className="btn-hero flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </button>
                    <button className="btn-outline-hero flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      Source Code
                    </button>
                  </div>
                </div>

                {/* Project Features */}
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-gradient">Key Features</h4>
                  <div className="space-y-3">
                    {project.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-muted-foreground">{feature}</p>
                      </div>
                    ))}
                  </div>

                  {/* Project Visualization */}
                  <div className="relative">
                    <div className="aspect-video bg-gradient-to-br from-card to-muted/50 rounded-xl border border-border/50 flex items-center justify-center group-hover:border-primary/30 transition-colors duration-300">
                      <div className="text-center space-y-4">
                        <Code className="w-16 h-16 text-primary/50 mx-auto" />
                        <div className="space-y-2">
                          <p className="font-semibold text-foreground/70">Project Screenshot</p>
                          <p className="text-sm text-muted-foreground">Coming Soon</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <ExternalLink className="w-8 h-8 text-primary mx-auto" />
                        <p className="text-sm font-semibold text-primary">View Project</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card-glass inline-block">
            <h3 className="text-2xl font-bold mb-4">
              Interested in <span className="text-gradient">Collaborating?</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              I'm always open to discussing new projects, creative ideas, and opportunities to be part of your vision.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-hero"
            >
              Let's Work Together
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;