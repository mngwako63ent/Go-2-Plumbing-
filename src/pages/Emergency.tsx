import { motion } from 'motion/react';
import { Phone, AlertTriangle, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Emergency() {
  return (
    <div>
      <section className="bg-brand-red py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#0A192F_0%,transparent_50%)]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-8"
          >
            <AlertTriangle className="w-5 h-5 text-white" />
            <span className="text-sm font-bold uppercase tracking-widest">Emergency Service 24/7</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold mb-6">
            Plumbing <span className="text-brand-navy">Emergency?</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
            Don't panic. Our emergency response team is on standby across Gauteng to handle burst pipes, geyser failures, and major leaks.
          </p>
          <a href="tel:+27123456789" className="bg-brand-navy text-white px-12 py-6 rounded-2xl font-bold text-2xl hover:bg-brand-accent transition-all shadow-2xl inline-flex items-center gap-4">
            <Phone className="w-8 h-8" />
            Call +27 12 345 6789
          </a>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100">
              <div className="bg-brand-red/10 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-red mb-8">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-navy mb-4">30-Min Response</h3>
              <p className="text-gray-500 leading-relaxed">
                We prioritize emergency calls and aim to have a qualified plumber at your doorstep within 30-60 minutes across major Gauteng areas.
              </p>
            </div>
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100">
              <div className="bg-brand-red/10 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-red mb-8">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-navy mb-4">Fully Equipped</h3>
              <p className="text-gray-500 leading-relaxed">
                Our mobile workshops carry a full range of spare parts, geyser elements, and valves to ensure most repairs are completed on the first visit.
              </p>
            </div>
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100">
              <div className="bg-brand-red/10 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-red mb-8">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-brand-navy mb-4">Certified Work</h3>
              <p className="text-gray-500 leading-relaxed">
                Even in an emergency, we never compromise on quality. All work is performed by PIRB-registered plumbers and comes with a guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-8">Common Emergencies We Handle</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Burst Geysers & Leaks",
                "Major Pipe Bursts",
                "Sewer Line Blockages",
                "Water Pump Failures",
                "Flooding & Drainage Issues",
                "Commercial Kitchen Failures"
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-red rounded-full"></div>
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 p-8 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-white/60 italic">
                "Go2Plumbing arrived within 40 minutes of my call. They replaced my burst geyser and cleaned up the mess. Truly professional service in a stressful situation."
              </p>
              <p className="mt-4 font-bold text-brand-red">— James T., Sandton</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
