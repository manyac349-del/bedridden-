const specialities = [
  { icon: "👴", title: "Elderly Care", desc: "Dedicated support for seniors living alone or with limited mobility." },
  { icon: "🛏️", title: "Bedridden Patient Support", desc: "Consistent check-ins for those confined to bed due to illness or injury." },
  { icon: "🩺", title: "Chronic Illness Monitoring", desc: "Regular follow-ups for long-term conditions like diabetes, BP, and arthritis." },
  { icon: "🏥", title: "Post-Surgery Care", desc: "Emotional support and medication reminders during recovery periods." },
  { icon: "💊", title: "Diabetes & BP Care", desc: "Timely medication tracking and lifestyle monitoring calls." },
  { icon: "❤️", title: "Cardiac Follow-ups", desc: "Dedicated support for heart patients requiring consistent monitoring." },
  { icon: "🧠", title: "Mental & Emotional Wellness", desc: "Compassionate conversations to combat loneliness and depression." },
  { icon: "💉", title: "Medication Adherence", desc: "Ensuring patients never miss doses with structured reminder calls." },
];

const Specialities = () => {
  return (
    <section id="specialities" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Specialities</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            Medical Conditions We <span className="text-medical-blue">Cover</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Specialized care programs tailored to a wide range of medical conditions and patient needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specialities.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-medical-blue hover:shadow-card transition-all duration-300 cursor-default"
            >
              <span className="text-4xl mb-4 block">{item.icon}</span>
              <h3 className="font-bold text-charcoal mb-2 group-hover:text-medical-blue transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialities;
