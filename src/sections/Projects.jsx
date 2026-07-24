const projects = [
  {
    title: "Internal Retail Application",
    description:
      "Built 30+ reusable, accessible UI components for an internal retail platform. Improved performance via lazy loading, memoization, and optimized GraphQL queries, reducing over-fetching and speeding up load times.",
    image: "",
    tags: ["React.js", "Redux", "React Hooks", "TypeScript", "GraphQL"],
  },
  {
    title: "Signify - Dynalite Design Studio",
    description:
      "A frontend design configuration platform built with Angular 20+ signals, standalone components, and lazy-loaded feature flows. Includes a reusable library of 30+ OnPush components using a container/presentational architecture, backed by 90% unit test coverage.",
    image: "",
    tags: ["Angular 20+", "TypeScript", "Tailwind CSS", "Karma/Jasmine"],
  },
  {
    title: "Anthem - Elevance Health",
    description:
      "Engineered reusable AEM components for healthcare assessment and guidance tools across multiple brands. Implemented secure MFA recovery and SSO workflows, achieving 100% cross-browser stability on iOS/Safari and desktop.",
    image: "",
    tags: ["AEM", "HTML", "CSS", "jQuery", "JavaScript"],
  },
  {
    title: "Finacle - Wealth Management Portal",
    description:
      "Built the RM Web Portal, a wealth management application, using React.js for relationship managers to view and act on client data.",
    image: "",
    tags: ["React.js", "JavaScript"],
  },
  {
    title: "Mobile Banking Application - Infosys-PNB",
    description:
      "A secure, cross-platform banking app built with Wavemaker and React Native, featuring custom prefabs, REST API integration, and accessibility-compliant screens.",
    image: "",
    tags: ["React Native", "Wavemaker", "REST APIs"],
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
