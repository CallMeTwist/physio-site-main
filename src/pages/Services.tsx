import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Bone,
  Activity,
  Stethoscope,
  ArrowRight,
  CheckCircle,
  Brain,
  Baby,
  Users,

} from "lucide-react";

const services = [
  {
    id: "orthopedic",
    icon: Bone,
    title: "Orthopedic Rehabilitation",
    subtitle: "Restore movement, reduce pain",
    description:
      "Our orthopedic rehabilitation program addresses a wide range of musculoskeletal conditions. Whether you're dealing with chronic back pain, joint problems, or recovering from an injury, we create personalized treatment plans to help you regain function and mobility.",
    conditions: [
      "Lower back and neck pain",
      "Shoulder impingement and rotator cuff injuries",
      "Hip and knee osteoarthritis",
      "Tendinitis and bursitis",
      "Herniated discs",
      "Postural dysfunction",
    ],
    techniques: [
      "Manual therapy and joint mobilization",
      "Therapeutic exercise prescription",
      "Postural correction and ergonomic training",
      "Pain management techniques",
      "Functional movement training",
    ],
  },
  {
    id: "sports",
    icon: Activity,
    title: "Sports Injury Treatment",
    subtitle: "Get back in the game",
    description:
      "Our sports rehabilitation program is designed for athletes of all levels. From weekend warriors to professional athletes, we understand the unique demands of sport and the drive to return to peak performance safely and quickly.",
    conditions: [
      "ACL and ligament injuries",
      "Muscle strains and tears",
      "Ankle sprains",
      "Tennis and golfer's elbow",
      "Shin splints and stress fractures",
      "Concussion rehabilitation",
    ],
    techniques: [
      "Sport-specific rehabilitation protocols",
      "Return-to-sport testing and progression",
      "Performance optimization training",
      "Injury prevention programs",
      "Biomechanical analysis",
    ],
  },
  {
    id: "post-surgery",
    icon: Stethoscope,
    title: "Post-Surgery Recovery",
    subtitle: "Optimize your healing",
    description:
      "Recovery after surgery requires specialized care and expertise. Our post-operative rehabilitation programs are designed to optimize your healing, restore function, and get you back to your normal activities as safely and efficiently as possible.",
    conditions: [
      "Total joint replacements (hip, knee, shoulder)",
      "Spinal surgery recovery",
      "ACL reconstruction",
      "Rotator cuff repair",
      "Fracture fixation recovery",
      "Arthroscopic procedures",
    ],
    techniques: [
      "Surgeon-coordinated care protocols",
      "Progressive mobility programs",
      "Scar tissue management",
      "Strength and flexibility restoration",
      "Gait and balance training",
    ],
  },
  
  {
  id: "neuro-physio",
  icon: Brain,
  title: "Neurological Physiotherapy",
  subtitle: "Improving movement, restoring independence",
  description:
    "Our neurological physiotherapy service supports individuals living with conditions affecting the brain, spinal cord, and nerves. We focus on improving mobility, strength, balance, and confidence to help you regain independence and enhance your quality of life.",
  conditions: [
    "Stroke recovery",
    "Parkinson’s disease",
    "Multiple sclerosis",
    "Spinal cord injuries",
    "Neuropathy and nerve-related weakness",
    "Balance and coordination disorders",
  ],
  techniques: [
    "Personalized rehabilitation based on your goals and abilities",
    "Balance and coordination retraining",
    "Mobility and walking confidence support",
    "Functional exercises for daily activities",
    "Long-term condition management strategies",
  ],
},
{
  id: "pediatric-physio",
  icon: Baby,
  title: "Pediatric Physiotherapy",
  subtitle: "Supporting healthy growth and movement",
  description:
    "Our pediatric physiotherapy service provides gentle, engaging care tailored for infants, children, and adolescents. We help improve movement skills, physical development, and confidence so children can participate fully in daily activities, school, and play.",
  conditions: [
    "Developmental delay",
    "Cerebral palsy",
    "Torticollis and plagiocephaly",
    "Pediatric sports injuries",
    "Postural and gait concerns",
    "Neuromuscular conditions",
  ],
  techniques: [
    "Age-appropriate, play-based therapy sessions",
    "Activities that build strength and coordination",
    "Support for motor skill development",
    "Guidance for parents to continue therapy at home",
    "Encouraging confidence and independence in movement",
  ],
},
{
  id: "geriatric-physio",
  icon: Users,
  title: "Geriatric Physiotherapy",
  subtitle: "Helping you stay active and independent",
  description:
    "Our geriatric physiotherapy service is designed to help older adults maintain mobility, reduce pain, and stay independent. We address age-related physical changes, recovery after illness or injury, and fall prevention to support safe, confident movement.",
  conditions: [
    "Arthritis and joint stiffness",
    "Balance problems and fall risk",
    "Post-fracture or surgery recovery",
    "Generalized weakness and deconditioning",
    "Mobility limitations",
    "Chronic pain conditions",
  ],
  techniques: [
    "Gentle, individualized exercise programs",
    "Balance and walking confidence training",
    "Support for safe daily movement",
    "Strategies to maintain strength and flexibility",
    "Guidance for managing long-term conditions",
  ],
},

];

const additionalServices = [
  "Manual Therapy",
  "Dry Needling",
  "Cupping Therapy",
  "Electrical Stimulation",
  "Ultrasound Therapy",
  "Kinesiology Taping",
  "Custom Exercise Programs",
  "Ergonomic Assessments",
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient section-padding">
        <div className="container-width mx-auto text-center">
          <p className="text-primary font-medium mb-3">Our Services</p>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 max-w-3xl mx-auto">
            Comprehensive Physiotherapy <span className="text-gradient">Solutions</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From injury recovery to performance optimization, our specialized 
            services are designed to meet your unique needs and help you achieve 
            your health goals.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto">
          <div className="space-y-32">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className="flex flex-col gap-12 items-stretch">
                  {/* Content Side */}
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    <p className="text-primary font-medium mb-2">{service.subtitle}</p>
                    <h2 className="text-3xl md:text-4xl font-serif mb-4">{service.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div>
                      <Button asChild size="lg">
                        <Link to="/contact">
                          Book This Service
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Cards Side */}
                  <div className="flex-1 flex flex-col gap-6">
                    <div className="bg-card rounded-2xl p-8 card-elevated border border-border/50 flex-1">
                      <h3 className="font-serif text-xl font-semibold mb-5 text-foreground">
                        Conditions We Treat
                      </h3>
                      <ul className="grid gap-3">
                        {service.conditions.map((condition) => (
                          <li key={condition} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{condition}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-secondary/50 rounded-2xl p-8 flex-1">
                      <h3 className="font-serif text-xl font-semibold mb-5 text-foreground">
                        Treatment Techniques
                      </h3>
                      <ul className="grid gap-3">
                        {service.techniques.map((technique) => (
                          <li key={technique} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-foreground">{technique}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Divider between services (except last) */}
                {index < services.length - 1 && (
                  <div className="mt-24 flex items-center justify-center">
                    <div className="h-px bg-border flex-1 max-w-xs" />
                    <div className="w-2 h-2 rounded-full bg-primary mx-4" />
                    <div className="h-px bg-border flex-1 max-w-xs" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-muted/50">
        <div className="container-width mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif mb-4">Additional Treatment Options</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer a variety of complementary treatments to enhance your recovery.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {additionalServices.map((service) => (
              <span
                key={service}
                className="px-6 py-3 bg-card rounded-full text-foreground border border-border/50 card-elevated"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-width mx-auto text-center">
          <h2 className="text-3xl font-serif text-primary-foreground mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
            Book a comprehensive assessment and we'll create a personalized 
            treatment plan tailored to your specific needs.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="bg-card text-foreground hover:bg-card/90"
          >
            <Link to="/contact">
              Schedule Your Assessment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
