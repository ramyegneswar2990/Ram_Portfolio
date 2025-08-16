import { Code2, Database, Globe, Cpu, GitBranch, Settings } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 className="w-8 h-8" />,
      skills: ["C", "C++", "Python", "Java"],
      color: "from-primary to-primary-glow",
    },
    {
      title: "Full-Stack Development",
      icon: <Globe className="w-8 h-8" />,
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "REST APIs"],
      color: "from-accent to-accent-glow",
    },
    {
      title: "Databases",
      icon: <Database className="w-8 h-8" />,
      skills: ["SQL", "MongoDB", "MySQL"],
      color: "from-primary-glow to-accent",
    },
    {
      title: "CS Concepts",
      icon: <Cpu className="w-8 h-8" />,
      skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Machine Learning"],
      color: "from-accent-glow to-primary",
    },
    {
      title: "Version Control",
      icon: <GitBranch className="w-8 h-8" />,
      skills: ["Git", "GitHub"],
      color: "from-primary to-accent-glow",
    },
    {
      title: "Tools & Platforms",
      icon: <Settings className="w-8 h-8" />,
      skills: ["Postman", "AWS", "Linux"],
      color: "from-accent to-primary-glow",
    },
  ];

  const certifications = [
    {
      title: "Joy of Computing Using Python",
      provider: "NPTEL",
      year: "2023",
    },
    {
      title: "E-Business",
      provider: "Online Certification",
      year: "2023",
    },
    {
      title: "AWS Fundamentals",
      provider: "Coursera",
      year: "2023",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit of programming languages, frameworks, and technologies 
            that enable me to build innovative solutions across the full technology stack.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="card-glow group cursor-pointer"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${category.color} mb-4`}>
                <div className="text-white">
                  {category.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium
                             hover:bg-primary/20 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="text-gradient">Certifications</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="card-glass text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-accent to-accent-glow rounded-full flex items-center justify-center">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                
                <h4 className="font-bold mb-2 group-hover:text-gradient transition-all duration-300">
                  {cert.title}
                </h4>
                <p className="text-primary font-medium">{cert.provider}</p>
                <p className="text-sm text-muted-foreground">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Progress Visualization */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="text-gradient">Proficiency Levels</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { skill: "Python", level: 90 },
              { skill: "JavaScript", level: 85 },
              { skill: "React", level: 80 },
              { skill: "Machine Learning", level: 75 },
              { skill: "Node.js", level: 70 },
              { skill: "AWS", level: 65 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{item.skill}</span>
                  <span className="text-primary font-bold">{item.level}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary-glow rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;