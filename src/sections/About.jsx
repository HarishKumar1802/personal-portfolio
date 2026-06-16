import { Blocks, Zap, Accessibility, Database } from "lucide-react";

const highlights = [
  {
    icon: Blocks,
    title: "Component Architecture",
    description:
      "Building reusable, scalable UI systems using standalone components and signals.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Asset bundling and minimizing change detection overhead for lightning-fast loads.",
  },
  {
    icon: Accessibility,
    title: "Accessibility (WCAG)",
    description:
      "Ensuring enterprise applications are fully inclusive and compliant.",
  },
  {
    icon: Database,
    title: "Enterprise CMS UI",
    description:
      "Engineering responsive, accessible templates and UI components within ecosystems like AEM and Drupal.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-10 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Frontend Engineer based in Bengaluru with over 4 years of
                experience building enterprise-grade applications. My expertise
                spans Angular, React, JavaScript, AEM, Drupal, and modern
                frontend architecture.
              </p>
              <p>
                Throughout my career, I've developed reusable component
                libraries, integrated REST APIs, optimized application
                performance, and delivered accessible user experiences that meet
                WCAG standards.
              </p>
              <p>
                I enjoy solving complex UI challenges, improving developer
                experience through reusable architectures, and building products
                that scale.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to create digital experiences that are not just functional, but exceptionally performant—engineering scalable products that users love to navigate and teams love to maintain."
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                {/* the above style is used to make the list come in sequence delay, for that in tailwind it is bit complicated, so used style */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
