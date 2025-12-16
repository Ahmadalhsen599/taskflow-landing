
import { UserPlus, ListTodo, Rocket } from "lucide-react";

const HowItWorks = () => {
  // Steps configuration
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Create Your Account",
      description:
        "Sign up in seconds with your email or connect through Google. No credit card required to start your free trial.",
    },
    {
      number: "02",
      icon: ListTodo,
      title: "Organize Your Tasks",
      description:
        "Add tasks, set priorities, assign team members, and organize everything into projects. Drag and drop to reorder.",
    },
    {
      number: "03",
      icon: Rocket,
      title: "Achieve Your Goals",
      description:
        "Track progress, celebrate wins, and watch your productivity soar. Get insights to continuously improve.",
    },
  ];

  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          {/* <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            How It Works
          </span> */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" id="get_started">
            Get started in
            <br />
            <span className="gradient-text" id="next">3 simple steps</span>
          </h2>
          {/* <p className="text-lg text-muted-foreground">
            No complex setup. No learning curve. Start managing your tasks 
            effectively from day one.
          </p> */}
        </div>

        {/* Steps container */}
        <div className="relative">
          {/* Connection line (visible on desktop) */}
          <div className="hidden lg:block absolute top-24 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Steps grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step number badge */}
                <div className="relative mb-8">
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl scale-150" />
                  
                  {/* Main circle */}
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-glow">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                    {step.number}
                  </div>
                </div>

                {/* Step title */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>

                {/* Step description */}
                <p className="text-muted-foreground leading-relaxed max-w-sm">
                  {step.description}
                </p>

                {/* Arrow indicator for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden mt-8 w-8 h-8 text-muted-foreground/50">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-full h-full"
                    >
                      <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
