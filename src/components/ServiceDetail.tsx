import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, Mail } from 'lucide-react';

interface ServiceDetailProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  image: string;
  projects: { title: string; description: string; image: string }[];
}

export default function ServiceDetail({ title, subtitle, description, benefits, image, projects }: ServiceDetailProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-navy/80"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white mb-6">{title}</h1>
            <p className="text-xl text-brand-red font-serif italic">{subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-3xl font-display font-bold text-brand-navy mb-8">Service Overview</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-10 whitespace-pre-line">
                {description}
              </p>
              <div className="space-y-4">
                <h3 className="text-xl font-display font-bold text-brand-navy mb-6">Key Benefits</h3>
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <CheckCircle2 className="text-brand-red w-6 h-6 shrink-0" />
                    <span className="font-semibold text-brand-navy">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-navy p-10 rounded-[2rem] text-white sticky top-32">
              <h3 className="text-2xl font-display font-bold mb-6">Request a Quote</h3>
              <p className="text-white/60 mb-8">Interested in our {title.toLowerCase()} services? Contact us today for a professional assessment and transparent quote.</p>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-red p-3 rounded-lg">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase font-bold tracking-wider">Call Us</p>
                    <p className="font-bold">+27 12 345 6789</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-brand-red p-3 rounded-lg">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase font-bold tracking-wider">Email Us</p>
                    <p className="font-bold">info@go2plumbing.co.za</p>
                  </div>
                </div>
              </div>
              <Link to="/contact" className="btn-red w-full block text-center py-4">
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy text-center mb-16">Example Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-brand-navy mb-2">{project.title}</h4>
                  <p className="text-sm text-gray-500">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
