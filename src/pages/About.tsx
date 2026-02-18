import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Award, GraduationCap, Heart, Users, ArrowRight } from "lucide-react";

const credentials = [
  "Doctor of Physical Therapy (DPT)",
  "Board Certified Orthopedic Clinical Specialist",
  "Certified Strength and Conditioning Specialist",
  "Manual Therapy Certification",
  "Sports Rehabilitation Specialist",
];

const values = [
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description:
      "Every treatment plan is tailored to your unique needs, goals, and lifestyle. You're not just a patient – you're a partner in your recovery.",
  },
  {
    icon: Award,
    title: "Evidence-Based Practice",
    description:
      "We stay current with the latest research and techniques to ensure you receive the most effective treatments available.",
  },
  {
    icon: Users,
    title: "Holistic Approach",
    description:
      "We treat the whole person, not just the symptoms. Our comprehensive approach addresses the root cause of your condition.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Our commitment to ongoing education means you benefit from the latest advances in physiotherapy science.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient section-padding">
        <div className="container-width mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <p className="text-primary font-medium">About Us</p>
              <h1 className="text-4xl md:text-5xl font-serif leading-tight">
                Meet Dr. Emily <span className="text-gradient">Richardson</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over 15 years of experience in physiotherapy, Dr. Richardson 
                has dedicated her career to helping patients overcome pain and 
                regain their quality of life. Her passion for movement and healing 
                drives everything we do at Restore Physiotherapy.
              </p>
            </div>
            
            <div className="relative animate-fade-in">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Dr. Emily Richardson, Lead Physiotherapist"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-serif mb-6">Professional Background</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Dr. Emily Richardson founded Restore Physiotherapy with a simple 
                  mission: to provide exceptional, personalized care that helps 
                  patients achieve their full potential. Her journey began at the 
                  University of Health Sciences, where she graduated top of her class.
                </p>
                <p>
                  After completing her doctorate, she spent five years working with 
                  professional athletes and elite sports teams, honing her skills in 
                  sports rehabilitation and injury prevention. This experience gave 
                  her unique insights into the body's remarkable ability to heal and 
                  adapt.
                </p>
                <p>
                  Today, she brings that same level of expertise and dedication to 
                  every patient, whether they're recovering from surgery, managing 
                  chronic pain, or looking to improve their athletic performance.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif mb-6">Credentials & Certifications</h2>
              <ul className="space-y-4">
                {credentials.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg"
                  >
                    <Award className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-width mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-primary font-medium mb-3">Our Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              Values That Guide Our Care
            </h2>
            <p className="text-muted-foreground text-lg">
              These core principles shape every interaction and treatment at 
              Restore Physiotherapy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-2xl p-8 card-elevated border border-border/50"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto text-center">
          <h2 className="text-3xl font-serif mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Schedule a consultation with Dr. Richardson and take the first step 
            towards a pain-free, active life.
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">
              Book a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
