import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const benefits = [
  "Evidence-based treatment",
  "Personalized care plans",
  "Experienced therapists",
];

const Hero = () => {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="container-width mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
              Now accepting new patients
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight">
              Your Path to{" "}
              <span className="text-gradient">Pain-Free</span>{" "}
              Living Starts Here
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Expert physiotherapy care tailored to your unique needs. We combine 
              cutting-edge techniques with compassionate care to help you move better 
              and live fuller.
            </p>

            <ul className="space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Book Your Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary to-accent">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional physiotherapist helping patient with rehabilitation exercises"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 card-elevated max-w-[240px] animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <span className="font-serif font-bold text-xl text-accent-foreground">15+</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Years Experience</p>
                  <p className="text-sm text-muted-foreground">Expert care you can trust</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Hero;
