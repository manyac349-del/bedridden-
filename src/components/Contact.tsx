import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-teal-green uppercase tracking-wider">Get in Touch</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-charcoal mt-2">
            Contact <span className="text-medical-blue">Us</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Have questions? Our care coordinators are available to help you get started.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: "+91 99999 99999",
                sub: "Mon–Sat, 8am–8pm",
                color: "bg-medical-blue",
                href: "tel:+919999999999",
              },
              {
                icon: Mail,
                label: "Email",
                value: "care@bedridden.in",
                sub: "We reply within 24 hours",
                color: "bg-teal-green",
                href: "mailto:care@bedridden.in",
              },
              {
                icon: MapPin,
                label: "Address",
                value: "bedridden Healthcare Pvt. Ltd.",
                sub: "Bangalore, Karnataka, India",
                color: "bg-soft-orange",
                href: "#",
              },
            ].map(({ icon: Icon, label, value, sub, color, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-start gap-4 p-5 rounded-2xl bg-muted hover:shadow-card transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">{label}</p>
                  <p className="font-bold text-charcoal mt-0.5">{value}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Map embed */}
          <div className="rounded-3xl overflow-hidden border border-border shadow-card h-80 lg:h-auto relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497698.99!2d77.35073!3d12.97194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="bedridden office location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
