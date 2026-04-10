import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Droplets, 
  Waves, 
  Thermometer, 
  Wrench, 
  ArrowRight,
  CheckCircle2,
  Phone
} from 'lucide-react';

export default function Services() {
  const allServices = [
    {
      title: 'Geyser Excellence',
      description: 'Energy-efficient geyser installations and 24/7 emergency repairs.',
      icon: <Thermometer className="w-8 h-8" />,
      href: '/services/geysers',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/646653155_122156750354939391_4302033346294999458_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEagGDSy4EMgi7WlaDIjFZ_T-8wxnu-dNRP7zDGe7501MXbPjoYBelKfVbkxovW-7veHmWUBBSnSuk63RLwxLnY&_nc_ohc=GFHaI6B0IeEQ7kNvwH31qpI&_nc_oc=AdqOhKHBFVnIk_0u8pHdo2i3Pe2LqGTZHz5FyF9aZxVMHCl6Md_zJ4ejMwv6j6oi6HI&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=Jb_hFqxUnB1yN-o4K9szAQ&_nc_ss=7a3a8&oh=00_Af1amG68k8KuwdPUPlQLcvIso3Y9jq656zkf4jDCd-j7qA&oe=69DE5FEC'
    },
    {
      title: 'Water Management',
      description: 'Water tanks, pump installations, and filtration systems.',
      icon: <Droplets className="w-8 h-8" />,
      href: '/services/water-management',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775803733/balouriarajesh-leaking-tap-5857559_1920_iktx34.jpg'
    },
    {
      title: 'Industrial Plumbing',
      description: 'Large-scale commercial installations and maintenance.',
      icon: <Waves className="w-8 h-8" />,
      href: '/services/industrial',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775748174/stevepb-plumbing-840835_1280_tp6jm4.jpg'
    },
    {
      title: 'Residential Plumbing',
      description: 'Complete home plumbing solutions and renovations.',
      icon: <Wrench className="w-8 h-8" />,
      href: '/services/residential',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775803857/fionastucla-digging-2111404_1280_aowegs.jpg'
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
            Our <span className="text-brand-red">Services</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl">
            From emergency repairs to large-scale industrial installations, we provide precision plumbing solutions across Gauteng.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {allServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500"
              >
                <div className="grid lg:grid-cols-2">
                  <div className="aspect-square lg:aspect-auto overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-10 flex flex-col justify-center">
                    <div className="text-brand-red mb-6">{service.icon}</div>
                    <h3 className="text-2xl font-display font-bold text-brand-navy mb-4">{service.title}</h3>
                    <p className="text-gray-500 mb-8 leading-relaxed">{service.description}</p>
                    <Link to={service.href} className="btn-outline text-center group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white">
                      View Service Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Mini */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-brand-navy rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="max-w-3xl relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-8">Need a custom solution?</h2>
              <p className="text-xl text-white/60 mb-12">
                Our engineering team can design and implement bespoke water management and plumbing systems for complex requirements.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold">PIRB Certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold">Fully Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-red w-6 h-6" />
                  <span className="font-bold">Gauteng Wide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
