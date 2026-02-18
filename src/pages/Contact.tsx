import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "+234 7064412910",
    subtext: "Mon-Fri 8am-7pm",
  },
  {
    icon: Mail,
    title: "Email",
    details: "deved@gmail.com",
    subtext: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Location",
    details: "Somewhere on",
    subtext: "Earth",
  },
  {
    icon: Clock,
    title: "Hours",
    details: "Mon-Fri: 8am-7pm",
    subtext: "Sat: 9am-2pm",
  },
];

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient section-padding">
        <div className="container-width mx-auto text-center">
          <p className="text-primary font-medium mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">
            Book Your <span className="text-gradient">Appointment</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your journey to recovery? Fill out the form below 
            and we'll get back to you within 24 hours to schedule your first visit.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-width mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl p-8 md:p-10 card-elevated border border-border/50">
                <h2 className="text-2xl font-serif mb-6">Request an Appointment</h2>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(123) 456-7890"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service of Interest</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="orthopedic">Orthopedic Rehabilitation</SelectItem>
                        <SelectItem value="sports">Sports Injury Treatment</SelectItem>
                        <SelectItem value="post-surgery">Post-Surgery Recovery</SelectItem>
                        <SelectItem value="assessment">General Assessment</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredDate">Preferred Date</Label>
                    <Input
                      id="preferredDate"
                      type="date"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell Us About Your Condition</Label>
                    <Textarea
                      id="message"
                      placeholder="Please describe your condition, symptoms, or any relevant information that will help us prepare for your visit..."
                      rows={5}
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-1"
                      required
                    />
                    <label htmlFor="consent" className="text-sm text-muted-foreground">
                      I consent to Restore Physiotherapy contacting me regarding my 
                      inquiry. I understand my information will be handled according to 
                      the privacy policy.
                    </label>
                  </div>

                  <Button type="submit" size="lg" className="w-full md:w-auto">
                    <Send className="w-4 h-4 mr-2" />
                    Send Request
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="bg-card rounded-xl p-6 card-elevated border border-border/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                      <p className="text-foreground">{info.details}</p>
                      <p className="text-sm text-muted-foreground">{info.subtext}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Map Placeholder */}
              <div className="bg-secondary rounded-xl aspect-[4/3] flex items-center justify-center">
                <div className="text-center p-6">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Interactive map would be displayed here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="section-padding bg-muted/50">
        <div className="container-width mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            Have Questions?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Check out our frequently asked questions or give us a call. 
            We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">
              View FAQs
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+1234567890">
                <Phone className="w-4 h-4 mr-2" />
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
