
import { Zap, Users, BarChart3 } from "lucide-react";

const Features = () => {
  // Feature data configuration
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Create, organize, and complete tasks in seconds. Our intuitive interface eliminates friction and keeps you focused on what matters.",
      color: "feature-1",
      gradient: "from-feature-1/20 to-feature-1/5",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Assign tasks, share progress, and communicate seamlessly. Keep everyone aligned with real-time updates and smart notifications.",
      color: "feature-2",
      gradient: "from-feature-2/20 to-feature-2/5",
    },
    {
      icon: BarChart3,
      title: "Powerful Analytics",
      description:
        "Track productivity trends, identify bottlenecks, and make data-driven decisions with comprehensive reporting dashboards.",
      color: "feature-3",
      gradient: "from-feature-3/20 to-feature-3/5",
    },
  ];

  return (
    <section id="features" className="section-padding bg-section-alt">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          {/* <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Features
          </span> */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" id="Everything">
            Everything you need to
            <br />
            <span className="gradient-text" id="next">stay organized</span>
          </h2>
          {/* <p className="text-lg text-muted-foreground">
            Powerful features designed to help you manage tasks efficiently and 
            collaborate with your team effortlessly.
          </p> */}
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative bg-card rounded-2xl p-8 border border-border shadow-soft card-hover animate-fade-in-delay-${index + 1}`}
            >
              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon container */}
                <div
                  className={`w-14 h-14 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}
                  style={{
                    backgroundColor: `hsl(var(--${feature.color}) / 0.1)`,
                  }}
                >
                  <feature.icon
                    className="w-7 h-7"
                    style={{ color: `hsl(var(--${feature.color}))` }}
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
