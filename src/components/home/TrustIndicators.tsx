import { Award, Users, Star, Clock, Activity, UserCheck } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Patients Treated",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Patient Rating",
  },
  {
    icon: Award,
    value: "4",
    label: "Years Experience",
  },
 {
    icon: UserCheck,
    value: "300+",
    label: "Successful Rehab Cases",
  },
];

const TrustIndicators = () => {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="container-width mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-16 h-16 rounded-full bg-card mx-auto mb-4 flex items-center justify-center card-elevated">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-1">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
