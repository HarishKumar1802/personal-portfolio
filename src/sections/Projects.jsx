const projects = [
  {
    title: "Signify - Dynalite Design Studio",
    description:
      "A robust frontend design configuration platform utilizing signals and a standalone library of 30+ reusable UI components.",
    image: "",
    tags: ["Angular 20+", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "UST Health Proof",
    description:
      "Engineered the frontend interface for healthcare web applications, translating wireframes into pixel-perfect UI components and optimizing client-side performance.",
    image: "",
    tags: ["Drupal", "Twig", "SCSS", "JavaScript"],
  },
  {
    title: "Anthem - Elevance Health",
    description:
      "Developed the frontend UI for accessible healthcare assessment tools, implementing the client-side screens and integration for secure MFA and SSO workflows.",
    image: "",
    tags: ["AEM", "HTML", "CSS", "jQuery"],
  },
  {
    title: "Infosys-PNB Mobile Banking",
    description:
      "A secure, cross-platform mobile banking frontend built with custom prefabs and client-side REST API integrations.",
    image: "",
    tags: ["React Native", "Wavemaker"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-10 relative overflow-hidden scroll-mt-20">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
