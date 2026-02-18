import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Marathon Runner",
    content:
      "After my knee injury, I thought my running days were over. The team at Restore not only helped me recover but made me stronger than before. I completed my first marathon post-recovery!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "James Thompson",
    role: "Office Professional",
    content:
      "Years of desk work left me with chronic back pain. The personalized treatment plan I received has been life-changing. I'm pain-free and have learned how to maintain a healthy spine.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Maria Garcia",
    role: "Retired Teacher",
    content:
      "After my hip replacement surgery, I was worried about recovery. The post-surgery rehabilitation program was excellent. The therapists were patient, encouraging, and truly expert.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-width mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-3">Patient Stories</p>
          <h2 className="text-3xl md:text-4xl font-serif mb-4">
            What Our Patients Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real patients who have experienced the difference 
            our care can make.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 card-elevated border border-border/50 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
