import { Code2, Palette, Rocket } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following best practices and modern standards."
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Beautiful Design",
      description: "Creating intuitive interfaces with attention to detail and user experience."
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Fast Performance",
      description: "Optimizing applications for speed and efficiency across all devices."
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About Me
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Passionate developer with expertise in modern web technologies
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-card p-8 rounded-xl border border-border">
            <p className="text-lg leading-relaxed mb-4">
              I'm currently pursuing BSc (Hons) in Computer Science with specialization in Artificial Intelligence 
              and Machine Learning at Nagindas Khandwala College, Mumbai (CGPA: 9.86). As an IT Intern at Prime 
              Infotech Solutions, I've gained hands-on experience in web development, automation bot development, 
              computer networking, and data analysis.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My expertise spans across full-stack development with proficiency in multiple programming languages 
              including Python, Java, JavaScript, and frameworks like Flutter, React, TensorFlow, and Keras. I'm 
              passionate about building innovative solutions that combine modern web technologies with artificial 
              intelligence to solve real-world problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
