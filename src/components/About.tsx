import { GraduationCap, Calendar, MapPin, Trophy } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science",
      institution: "SRM University",
      period: "2022 - 2026",
      status: "Current",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      degree: "Intermediate",
      institution: "Narayana Junior College",
      period: "2020 - 2022",
      status: "Completed",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      degree: "Secondary Education",
      institution: "Narayana High School",
      period: "2020",
      status: "Completed",
      icon: <GraduationCap className="w-6 h-6" />,
    },
  ];

  const achievements = [
    "Organized Robotrix Workshop as a Leadership Role",
    "85% Accuracy in Employee Burnout Prediction ML Model",
    "Multiple Certifications in Programming and Cloud Computing",
    "Full-Stack Web Development Projects",
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A passionate Computer Science student with a strong foundation in AI/ML and full-stack development,
            dedicated to solving real-world problems through innovative technology solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Bio */}
          <div className="space-y-8">
            <div className="card-glass">
              <h3 className="text-2xl font-bold mb-6 text-gradient">My Journey</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm Seeram Ram Yegneswar, a dedicated Computer Science student at SRM University 
                  with a passion for artificial intelligence, machine learning, and full-stack development. 
                  My journey in technology began with curiosity about how things work and evolved into 
                  a deep commitment to creating solutions that make a difference.
                </p>
                <p>
                  Through my studies and practical experience, I've developed expertise in multiple 
                  programming languages and frameworks. I believe in the power of technology to solve 
                  complex problems and am constantly exploring new ways to apply AI/ML concepts to 
                  real-world challenges.
                </p>
                <p>
                  When I'm not coding, I enjoy staying updated with the latest tech trends, 
                  participating in workshops, and contributing to open-source projects. 
                  I'm always eager to learn and collaborate with fellow developers and innovators.
                </p>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card-glass text-center">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold">Age</h4>
                <p className="text-muted-foreground">21</p>
              </div>
              <div className="card-glass text-center">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold">Location</h4>
                <p className="text-muted-foreground">India</p>
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            <div className="card-glass">
              <h3 className="text-2xl font-bold mb-6 text-gradient">Education</h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-primary/30 last:border-l-0">
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {edu.icon}
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          edu.status === 'Current' 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-primary/20 text-primary'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      <h4 className="font-semibold text-lg">{edu.degree}</h4>
                      <p className="text-primary">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="card-glass">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-accent" />
                <span className="text-gradient">Key Achievements</span>
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;