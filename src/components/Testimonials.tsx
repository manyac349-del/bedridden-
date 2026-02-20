import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Exceptional care beyond hospital walls.",
    detail: "My father is 78 and lives alone. bedridden's daily calls have been a lifeline — he looks forward to them every morning. I feel so much more at peace knowing someone is checking on him.",
    name: "Priya Sharma",
    relation: "Daughter of Patient",
    location: "Bangalore",
    rating: 5,
  },
  {
    quote: "A comforting presence when families can't be there.",
    detail: "After my mother's hip surgery, we couldn't always be with her. The volunteers were incredibly warm and professional — they genuinely cared about her recovery.",
    name: "Ravi Menon",
    relation: "Son of Patient",
    location: "Chennai",
    rating: 5,
  },
  {
    quote: "Peace of mind for our entire family.",
    detail: "We live in the US and were constantly worried about my grandfather in India. bedridden gave us real-time updates and daily reassurance. We sleep better now.",
    name: "Anita Krishnan",
    relation: "Granddaughter",
    location: "NRI Family",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            What <span className="text-medical-blue">Families Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-background rounded-3xl p-7 shadow-card border border-border flex flex-col">
              <Quote size={28} className="text-medical-blue/20 mb-4" />
              <p className="font-bold text-lg text-charcoal mb-3 italic">"{t.quote}"</p>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{t.detail}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="font-bold text-charcoal text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.relation} · {t.location}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={13} className="text-soft-orange fill-current" />
                  ))}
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
