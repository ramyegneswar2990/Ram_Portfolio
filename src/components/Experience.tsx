import { Briefcase, MapPin, Calendar, Award } from 'lucide-react';

const Experience = () => {
  const experience = {
    title: "AI/ML Intern",
    company: "Edunet Foundation",
    location: "Remote",
    period: "June 2023 - August 2023",
    type: "Internship",
    description: "Developed and implemented machine learning solutions focusing on employee wellness and predictive analytics.",
    achievements: [
      "Built ML model predicting employee burnout with 85% accuracy",
      "Performed comprehensive data preprocessing and feature engineering",
      "Implemented model optimization techniques to improve performance",
      "Delivered actionable HR insights for proactive wellness strategies",
      "Collaborated with cross-functional teams to understand business requirements",
    ],
    skills: ["Python", "Machine Learning", "Data Preprocessing", "Feature Engineering", "Model Optimization", "Data Analysis"],
  };

  const responsibilities = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Model Development",
      description: "Designed and trained machine learning models for predicting employee burnout using various algorithms and techniques.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Data Analysis",
      description: "Conducted thorough analysis of employee data to identify patterns and factors contributing to burnout.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Strategic Insights",
      description: "Provided data-driven recommendations to HR teams for implementing proactive employee wellness programs.",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hands-on experience in machine learning and AI development, 
            working on real-world projects that deliver measurable business value.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Experience Card */}
          <div className="card-glow mb-12">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              {/* Company Logo/Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-xl flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Experience Details */}
              <div className="flex-1 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gradient">{experience.title}</h3>
                    <p className="text-xl font-semibold text-foreground">{experience.company}</p>
                  </div>
                  
                  <div className="flex flex-col lg:items-end gap-2">
                    <span className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold">
                      {experience.type}
                    </span>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {experience.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {experience.location}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {experience.description}
                </p>

                {/* Key Achievements */}
                <div>
                  <h4 className="font-semibold mb-3 text-primary">Key Achievements:</h4>
                  <div className="space-y-2">
                    {experience.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-muted-foreground">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Used */}
                <div>
                  <h4 className="font-semibold mb-3 text-primary">Technologies & Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium
                                 hover:bg-primary/20 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Responsibilities */}
          <div className="grid md:grid-cols-3 gap-6">
            {responsibilities.map((responsibility, index) => (
              <div key={index} className="card-glass text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-accent to-accent-glow rounded-full flex items-center justify-center">
                  <div className="text-white">
                    {responsibility.icon}
                  </div>
                </div>
                
                <h4 className="font-bold mb-2 group-hover:text-gradient transition-all duration-300">
                  {responsibility.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {responsibility.description}
                </p>
              </div>
            ))}
          </div>

          {/* Impact Metrics */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="card-glass text-center">
              <div className="text-3xl font-bold text-gradient mb-2">85%</div>
              <p className="text-muted-foreground">Model Accuracy</p>
            </div>
            <div className="card-glass text-center">
              <div className="text-3xl font-bold text-gradient mb-2">3</div>
              <p className="text-muted-foreground">Months Duration</p>
            </div>
            <div className="card-glass text-center">
              <div className="text-3xl font-bold text-gradient mb-2">100%</div>
              <p className="text-muted-foreground">Project Completion</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;