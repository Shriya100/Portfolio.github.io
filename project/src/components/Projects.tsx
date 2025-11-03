import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Budget Tracker",
      description: "Personal finance management application with expense tracking, budget planning, and visual analytics to help users manage their finances effectively.",
      tags: ["React", "JavaScript", "Firebase", "Chart.js"],
      github: "https://github.com/shriyashukla/budget-tracker",
      demo: "#"
    },
    {
      title: "FileFlow",
      description: "Intelligent file management system with automated organization, cloud storage integration, and AI-powered search capabilities.",
      tags: ["Python", "Flutter", "Firebase", "AI/ML"],
      github: "https://github.com/shriyashukla/fileflow",
      demo: "#"
    },
    {
      title: "Intelligent Agent Automation Bot",
      description: "Developed during internship at Prime Infotech Solutions - an automation bot that streamlines workflows and improves operational efficiency.",
      tags: ["Python", "Automation", "API Integration", "ML"],
      github: "#",
      demo: "#"
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for data visualization and analysis, supporting decision-making processes through comprehensive data interpretation.",
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            A selection of my recent work and side projects
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:transform hover:-translate-y-2 flex flex-col"
              >
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
