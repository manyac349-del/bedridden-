import doctorImg from "@/assets/doctor.jpg";
import { Award, Shield, Star } from "lucide-react";

const DoctorSection = () => {
  return (
    <section id="doctor" className="section-padding bg-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Doctor card */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-card bg-gradient-to-br from-medical-blue to-teal-green p-1">
              <div className="rounded-[calc(1.5rem-4px)] overflow-hidden bg-background">
                <img
                  src={doctorImg}
                  alt="Dr. Rajesh Kumar - Medical Director"
                  className="w-full h-80 object-cover object-top"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-charcoal">Dr. Rajesh Kumar</h3>
                      <p className="text-teal-green font-medium text-sm">MD, Internal Medicine</p>
                      <p className="text-muted-foreground text-xs">Medical Director, bedridden</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={14} className="text-soft-orange fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 italic">
                    "Every patient deserves consistent care and human connection — not just inside hospitals, but in the comfort of their homes."
                  </p>
                </div>
              </div>
            </div>

            {/* Credentials */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-card border border-border">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-medical-blue" />
                <div>
                  <p className="text-xs font-bold text-charcoal">20+ Years</p>
                  <p className="text-xs text-muted-foreground">Clinical Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Medical Advisory</span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2 mb-6">
              Backed by <span className="text-medical-blue">Medical Expertise</span>
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-8">
              bedridden is not just a calling service — it's a medically-designed program. Every protocol, every monitoring checklist, and every support script is developed under the guidance of our experienced medical team.
            </p>

            <div className="space-y-4">
              {[
                { icon: Award, title: "Protocol-Driven Care", desc: "Every call follows a medically-approved script for safety and effectiveness." },
                { icon: Shield, title: "HIPAA-Aligned Privacy", desc: "Patient data handled with the highest standards of medical confidentiality." },
                { icon: Star, title: "Continuous Training", desc: "Volunteers are trained and regularly assessed by our medical team." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-medical-blue/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-medical-blue" />
                  </div>
                  <div>
                    <p className="font-bold text-charcoal text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
