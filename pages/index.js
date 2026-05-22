// Clontarf Pharmacy website with updated hours and enhanced service buttons

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function ClontarfPharmacy() {
  const todayIndex = new Date().getDay() - 1; // Shift so Monday=0, removes Sunday

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#3E2F23] font-sans">
      {/* Header */}
      <header className="shadow-sm sticky top-0 bg-[#F8F5EF] border-b border-[#E8E1D8] z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-semibold tracking-wide">Clontarf Pharmacy</h1>
          <nav className="space-x-6 text-base">
            <a href="#about" className="hover:text-[#7A5C3E]">About</a>
            <a href="#services" className="hover:text-[#7A5C3E]">Services</a>
            <a href="#contact" className="hover:text-[#7A5C3E]">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative min-h-[85vh] flex items-center"
        style={{
          backgroundImage: "url('/pharmacy-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-[#3E2F23]/70" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 text-[#F8F5EF]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight">
              Clontarf Pharmacy
            </h2>
            <p className="text-xl md:text-2xl mb-10">
              Trusted advice, professional care, and friendly service at your local family run pharmacy
            </p>
            <a
              href="#contact"
              className="inline-block bg-[#7A5C3E] hover:bg-[#5E4630] text-white rounded-2xl px-8 py-4 text-lg"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#EFE7DD] py-32">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center md:space-x-12 space-y-8 md:space-y-0">
          <div className="md:w-1/2">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              About Clontarf Pharmacy
            </h3>
            <p className="text-lg leading-relaxed mb-4">
              Clontarf Pharmacy is owned and operated with love and care by Paul and Emma Crowley. We’re a fully independent, family run pharmacy, serving the Clontarf community.
            </p>
            <p className="text-lg leading-relaxed">
              Drop in anytime we’re always glad to see you. Our experienced team is committed to providing professional healthcare advice with a personal touch.
            </p>
            <p className="text-lg leading-relaxed mt-4">
              Paul oversees everything in the dispensary, ensuring the highest standards of care, while Emma is a qualified, registered dietitian with extensive hospital and community experience.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="/pharmacy-hero.jpg"
              alt="Clontarf Pharmacy Team"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#F8F5EF] py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-semibold mb-12 tracking-tight">
            Our Services
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Prescription Dispensing",
              "Medicines Advice & Consultations",
              "Dietetic Advice",
              "Blood Pressure Checkup",
              "Health & Wellness Support",
              "Beauty, Skincare & Personal Care"
            ].map((service) => (
              <div
                key={service}
                className="rounded-2xl shadow-md border border-[#E8E1D8] bg-white p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <h4 className="font-medium text-lg">{service}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#EFE7DD] py-36">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          <h3 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight">
            Contact & Opening Hours
          </h3>
          <p className="text-lg">Visit us in-store or get in touch by phone or email.</p>
          <p className="text-lg"><strong>Address:</strong> Clontarf Pharmacy, 192b Clontarf Road, Clontarf, D03 NP76</p>
          <p className="text-lg">
  	     <strong>Phone:</strong> 01 833 3711 / 01 805 7970
	  </p>

          <p className="text-lg"><strong>Email:</strong> info@clontarfpharmacy.ie</p>

          <div className="mt-8 rounded-2xl shadow-md border border-[#E8E1D8] bg-white p-8">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#7A5C3E]" />
              <p className="font-semibold">Opening Hours</p>
            </div>

            {(() => {
              const days = [
                { name: "Monday", hours: "9:30 – 18:30" },
                { name: "Tuesday", hours: "9:30 – 18:30" },
                { name: "Wednesday", hours: "9:30 – 18:30" },
                { name: "Thursday", hours: "9:30 – 18:30" },
                { name: "Friday", hours: "9:30 – 18:30" },
                { name: "Saturday", hours: "9:30 – 18:00" }
              ];

              return (
                <div className="space-y-1 text-sm">
                  {days.map((day, index) => (
                    <div
                      key={day.name}
                      className={`flex justify-between px-3 py-1 rounded-lg ${
                        index === todayIndex ? "bg-[#7A5C3E]/20 font-semibold" : ""
                      }`}
                    >
                      <span>{day.name}</span>
                      <span>{day.hours}</span>
                    </div>
                  ))}
                </div>
              );
            })()}

            <p className="mt-4 text-xs text-gray-500 italic">
              Please note: We are closed daily between 13:00 and 14:00.
            </p>
          </div>

          <div className="mt-10">
            <p className="font-semibold mb-4">Find Us</p>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps?q=Clontarf+Pharmacy+192b+Clontarf+Road+D03+NP76&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3E2F23] text-[#F8F5EF] py-8">
        <div className="max-w-7xl mx-auto px-6 text-sm flex justify-between">
          <span>© {new Date().getFullYear()} Clontarf Pharmacy</span>
          <span>Professional Healthcare. Personal Service.</span>
        </div>
      </footer>
    </div>
  );
}
