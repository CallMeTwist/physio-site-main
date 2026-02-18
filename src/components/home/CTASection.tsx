import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding hero-gradient relative overflow-hidden">
      <div className="container-width mx-auto">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif text-primary-foreground mb-4">
              Ready to Start Your Recovery Journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Take the first step towards a pain-free life. Book your initial 
              assessment today and let our expert team create a personalized 
              treatment plan just for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="bg-card text-foreground hover:bg-card/90"
              >
                <Link to="/contact">
                  Book Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <a href="tel:+1234567890">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default CTASection;
