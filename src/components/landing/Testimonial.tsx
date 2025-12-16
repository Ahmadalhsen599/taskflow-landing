
import { Star, Quote } from "lucide-react";

const Testimonial = () => {
  // Testimonial data
  const testimonial = {
    quote:
      "TaskFlow has completely transformed how our team works. We've cut our meeting time in half and increased project completion rates by 40%. It's the best investment we've made for our productivity.",
    author: "Sarah Mitchell",
    role: "Product Manager",
    company: "TechStart Inc.",
    rating: 5,
    avatar: "SM", // Initials for avatar placeholder
  };

  return (
    <section id="testimonials" className="section-padding bg-section-alt">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
         
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Loved by teams
            <br />
            <span className="gradient-text" id="next">everywhere</span>
          </h2>
          {/* <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our customers have to say.
          </p> */}
        </div>

        {/* Testimonial card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-card rounded-2xl p-8 md:p-12 border border-border shadow-soft animate-fade-in-up">
            {/* Quote icon */}
            <div className="absolute -top-6 left-8 md:left-12">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-glow">
                <Quote className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>

            {/* Star rating */}
            <div className="flex items-center gap-1 mb-6 pt-4">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className={`w-5 h-5 ${
                    index < testimonial.rating
                      ? "fill-star text-star"
                      : "text-muted"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm font-medium text-muted-foreground">
                {testimonial.rating}.0
              </span>
            </div>

            {/* Quote text */}
            <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-8">
              "{testimonial.quote}"
            </blockquote>

            {/* Author info */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg">
                {testimonial.avatar}
              </div>

              {/* Name and details */}
              <div>
                <p className="font-bold text-foreground text-lg">
                  {testimonial.author}
                </p>
                <p className="text-muted-foreground">
                  {testimonial.role} at{" "}
                  <span className="text-primary font-medium">
                    {testimonial.company}
                  </span>
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-primary/5 to-transparent rounded-tl-full" />
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-6">
            Trusted by leading companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50">
            {/* Company logos placeholder - using text for simplicity */}
            {["Stripe", "Notion", "Figma", "Linear", "Vercel"].map((company) => (
              <span
                key={company}
                className="text-xl md:text-2xl font-bold text-muted-foreground/60"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
