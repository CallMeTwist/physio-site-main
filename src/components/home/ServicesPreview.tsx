import { Link } from "react-router-dom";
import { ArrowRight, Bone, Activity, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Bone,
    title: "Orthopedic Rehabilitation",
    description:
      "Comprehensive treatment for musculoskeletal conditions including back pain, arthritis, and joint injuries. We restore function and reduce pain.",
    link: "/services#orthopedic",
  },
  {
    icon: Activity,
    title: "Sports Injury Treatment",
    description:
      "Get back in the game with specialized sports rehabilitation. From sprains to complex injuries, we help athletes perform at their best.",
    link: "/services#sports",
  },
  {
    icon: Stethoscope,
    title: "Post-Surgery Recovery",
    description:
      "Structured rehabilitation programs to optimize your recovery after surgery. We guide you every step of the way to full mobility.",
    link: "/services#post-surgery",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-width mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-serif mb-4">
            Specialized Care for Every Need
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer a comprehensive range of physiotherapy services designed to 
            address your specific condition and help you achieve lasting results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 card-elevated border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <Link
                to={service.link}
                className="inline-flex items-center text-primary font-medium hover:gap-3 gap-2 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
