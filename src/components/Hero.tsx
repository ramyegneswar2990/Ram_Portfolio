import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import profileHero from '@/assets/profile-hero.jpg';
import techBg from '@/assets/tech-bg.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--card)) 50%, hsl(259 50% 15%) 100%)`,
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url(${techBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-accent/10 rounded-full animate-float stagger-1" />
        <div className="absolute bottom-20 left-20 w-16 h-16 bg-primary-glow/10 rounded-full animate-float stagger-2" />
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-accent-glow/10 rounded-full animate-float stagger-3" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="fade-in-up">
              <p className="text-accent font-semibold text-lg mb-4">
                Hello, I'm
              </p>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="text-gradient">Seeram Ram</span>
                <br />
                <span className="text-foreground">Yegneswar</span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-8">
                Computer Science Student | AI/ML Enthusiast | Full-Stack Developer
              </p>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Passionate about technology and innovation, building solutions that make a difference. 
                Currently pursuing B.Tech in Computer Science at SRM University.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fade-in-up stagger-1">
              <button
                onClick={scrollToContact}
                className="btn-hero flex items-center justify-center gap-2"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="/AP22110011302.pdf"
                download="Seeram_Ram_Yegneswar_Resume.pdf"
                className="btn-outline-hero flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 justify-center lg:justify-start fade-in-up stagger-2">
              <a
                href="https://github.com/ramyegneswar2990"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/50 hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-glow"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/ramyegneswar9949/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card/50 hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:scale-110 hover:shadow-glow"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:ramyegneswar_seeram@srmap.edu.in"
                className="p-3 rounded-full bg-card/50 hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-glow"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative flex justify-center lg:justify-end fade-in-up stagger-3">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-20 animate-glow"></div>
              
              {/* Image Container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <img
                  src="https://i.postimg.cc/90VQmqBD/Whats-App-Image-2025-08-16-at-22-17-42-14f28b57.jpg"
                  alt="Seeram Ram Yegneswar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error('Image failed to load:', e);
                    // Fallback to the original local image
                    const target = e.target as HTMLImageElement;
                    target.src = '/lovable-uploads/875dabd5-a52c-4918-aa09-450f8af3bcdd.png';
                  }}
                  onLoad={() => console.log('Image loaded successfully')}
                  crossOrigin="anonymous"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary rounded-full animate-float stagger-1"></div>
              <div className="absolute top-1/2 -left-8 w-4 h-4 bg-accent-glow rounded-full animate-float stagger-2"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up stagger-4">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;