import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "Java", "C/C++", "JavaScript", "Dart", "SQL", "HTML5", "CSS3"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "Flutter", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Bootstrap"]
    },
    {
      title: "Databases & Tools",
      skills: ["MySQL", "MongoDB", "Firebase", "Git", "VS Code", "Android Studio", "Jupyter Notebook", "Postman"]
    },
    {
      title: "AI/ML & Data Science",
      skills: ["Machine Learning", "Neural Networks", "Data Visualization", "Data Cleaning", "Matplotlib", "Seaborn"]
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Tools and technologies I work with
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <h3 className="text-xl font-semibold mb-4 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="text-sm px-3 py-1 hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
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
