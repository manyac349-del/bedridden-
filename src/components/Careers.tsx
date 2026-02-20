import { ArrowRight, Briefcase } from "lucide-react";

const openings = [
  {
    title: "Care Coordinator",
    type: "Full-Time",
    location: "Bangalore / Remote",
    desc: "Oversee patient registrations, manage volunteer assignments, and ensure care quality standards are met.",
    color: "text-medical-blue bg-medical-blue/10",
  },
  {
    title: "Medical Call Assistant",
    type: "Part-Time",
    location: "Remote",
    desc: "Conduct daily monitoring calls with patients, follow care protocols, and log health updates.",
    color: "text-teal-green bg-teal-green/10",
  },
  {
    title: "Volunteer Manager",
    type: "Full-Time",
    location: "Bangalore",
    desc: "Recruit, train, and manage our network of volunteer callers. Ensure volunteer-patient matching quality.",
    link: "#volunteer",
    color: "text-soft-orange bg-soft-orange/10",
  },
];

const Careers = () => {
  return (
    <section id="careers" className="section-padding bg-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Join Our Team</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            Careers at <span className="text-medical-blue">bedridden</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Be part of a mission-driven team making a real difference in elderly care across India.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {openings.map((job) => (
            <div key={job.title} className="group bg-background rounded-3xl border border-border p-6 shadow-card hover:shadow-cta transition-all duration-300 flex flex-col">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold ${job.color} mb-4 w-fit`}>
                <Briefcase size={13} />
                {job.type}
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-1 group-hover:text-medical-blue transition-colors">
                {job.title}
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{job.location}</p>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">{job.desc}</p>

              {job.link ? (
                <a
                  href={job.link}
                  className="flex items-center gap-2 text-sm font-semibold text-soft-orange hover:underline"
                >
                  Apply as Volunteer <ArrowRight size={14} />
                </a>
              ) : (
                <a
                  href="mailto:careers@bedridden.in"
                  className="flex items-center gap-2 text-sm font-semibold text-medical-blue hover:underline"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = "mailto:careers@bedridden.in";
                  }}
                >
                  Apply Now <ArrowRight size={14} />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center p-8 rounded-3xl bg-background border border-border shadow-card max-w-xl mx-auto">
          <p className="font-bold text-charcoal mb-2">Don't see your role?</p>
          <p className="text-sm text-muted-foreground mb-4">We're always looking for compassionate people to join our mission.</p>
          <a
            href="mailto:careers@bedridden.in"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-medical-blue text-white font-bold text-sm hover:bg-medical-blue/90 transition-colors shadow-cta"
          >
            Send Your Resume <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Careers;
