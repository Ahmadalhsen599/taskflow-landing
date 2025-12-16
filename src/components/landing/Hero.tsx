

import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

const Hero = () => {
  // Key benefits displayed as badges
  const benefits = [
    "Free 14-day trial",
    "No credit card required",
    "Cancel anytime",
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-subtle" />
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badge */}
          <span className="span1">

          </span>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight mb-6 animate-fade-in-up">
            Manage Tasks
            <br />
            <span className="gradient-text" id="next">Effortlessly</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-delay-1">
            Streamline your workflow, boost productivity, and never miss a deadline. 
            TaskFlow helps teams collaborate seamlessly and ship faster.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 animate-fade-in-delay-2">
            <Button variant="hero" className="w-full sm:w-auto group">
              Get Started Free
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button variant="hero-outline" className="w-full sm:w-auto group">
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Benefits list */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-delay-3">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image/Dashboard Preview */}
        <div className="mt-16 md:mt-20 animate-fade-in-delay-3">
          <div className="relative mx-auto max-w-5xl">
            {/* Shadow and glow effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            
            {/* Mock dashboard card */}
            <div className="relative bg-card rounded-2xl border border-border shadow-medium overflow-hidden">
              {/* Window controls */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-star/60" />
                <div className="w-3 h-3 rounded-full bg-feature-3/60" />
              </div>
              
              {/* Dashboard content mock */}
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {/* Stats cards */}
                  {[
                    { label: "Tasks Completed", value: "247", change: "+12%" },
                    { label: "In Progress", value: "34", change: "+5%" },
                    { label: "Team Members", value: "12", change: "+2" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-xl bg-secondary/50 border border-border"
                    >
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                        <span className="text-xs font-medium text-primary mb-1">{stat.change}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Task list mock */}
                <div className="space-y-3">
                  {[
                    { title: "Design new landing page", status: "completed", priority: "high" },
                    { title: "Review marketing strategy", status: "in-progress", priority: "medium" },
                    { title: "Update documentation", status: "pending", priority: "low" },
                  ].map((task, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border"
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          task.status === "completed"
                            ? "bg-primary border-primary"
                            : "border-muted-foreground"
                        }`}
                      >
                        {task.status === "completed" && (
                          <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                        )}
                      </div>
                      <span
                        className={`flex-1 font-medium ${
                          task.status === "completed"
                            ? "text-muted-foreground line-through"
                            : "text-foreground"
                        }`}
                      >
                        {task.title}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          task.priority === "high"
                            ? "bg-destructive/10 text-destructive"
                            : task.priority === "medium"
                            ? "bg-star/10 text-star"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
