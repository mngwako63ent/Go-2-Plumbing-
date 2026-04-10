import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Users, MapPin, CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Precision',
      description: 'We believe in doing things right the first time. Our attention to detail ensures long-lasting results.',
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      title: 'Integrity',
      description: 'Transparent pricing and honest advice are the cornerstones of our business relationship with you.',
      icon: <Award className="w-8 h-8" />
    },
    {
      title: 'Reliability',
      description: 'When we say we will be there, we will. Our emergency services are truly 24/7.',
      icon: <Users className="w-8 h-8" />
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-navy py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold mb-6"
          >
            About <span className="text-brand-red">Go2Plumbing</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl">
            Established with a vision to redefine plumbing standards in Gauteng, we have grown into a premier service provider trusted by thousands.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Our Team"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-brand-red p-10 rounded-3xl text-white hidden md:block">
                <p className="text-5xl font-display font-extrabold mb-1">100%</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Customer Satisfaction</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy mb-8">Professionalism in every pipe.</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Go2Plumbing was founded on the principle that plumbing services should be as professional and high-quality as any other premium service. We moved away from the "flyer-on-the-gate" approach to build a brand that stands for reliability, technical excellence, and superior customer service.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-12">
                Based in Gauteng, we serve a diverse range of clients—from luxury residential estates in Sandton to large industrial complexes in Johannesburg South. Our team of PIRB-registered plumbers is constantly trained on the latest energy-efficient technologies and water management systems.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold text-brand-navy">VAT Registered Entity</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold text-brand-navy">Fully Insured for Peace of Mind</span>
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold text-brand-navy">PIRB Certified Professionals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 text-center group hover:bg-brand-navy transition-all duration-500">
                <div className="bg-brand-red/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 text-brand-red group-hover:bg-white group-hover:text-brand-red transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-brand-navy mb-4 group-hover:text-white transition-colors">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed group-hover:text-white/60 transition-colors">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-brand-navy rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-8">Serving Gauteng</h2>
                <p className="text-xl text-white/60 mb-12">
                  We have strategically positioned teams across the province to ensure rapid response times, especially for emergencies.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">Soweto</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">Sandton</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">Johannesburg</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">Midrand</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">Pretoria</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-brand-red w-5 h-5" />
                    <span className="font-bold">East Rand</span>
                  </div>
                </div>
              </div>
              <div className="aspect-video rounded-3xl overflow-hidden border-4 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
                  alt="Gauteng Map"
                  className="w-full h-full object-cover opacity-50 grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
