import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Droplets, 
  Waves, 
  Thermometer, 
  Wrench, 
  ShieldCheck, 
  Clock, 
  CreditCard, 
  UserCheck,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const [activeReview, setActiveReview] = useState(0);

  const services = [
    {
      title: 'Tank Installations',
      description: 'Reliable water storage solutions for residential and commercial properties.',
      icon: <Droplets className="w-8 h-8" />,
      href: '/services/water-management',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t1.6435-9/118615768_143653324084779_1143001606150028504_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHgADBR_UlJdcJn-U-kYxa50xyXRqtyAOrTHJdGq3IA6gPxPIbC6hKDZTzlUU-HjGS3CSLlvymIom1ewd-5J33x&_nc_ohc=Xxn6zm2AJ5YQ7kNvwHde-Nu&_nc_oc=AdrrO2C1_lZdoZjdr-lVo1DC5sdvKMn5oxe-RDSNDPDn-PoXKBPpg4PQ11sumJSDF64&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=CL4N7XkVJ4AAzWHSnoDTcA&_nc_ss=7a3a8&oh=00_Af1gIl5UHtT3fZW7Nsq7WQGBwHJddohj2BD3a9eIcpasVQ&oe=6A001BEC'
    },
    {
      title: 'Water Pump Services',
      description: 'High-performance booster and borehole pump installations and repairs.',
      icon: <Waves className="w-8 h-8" />,
      href: '/services/water-management',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/647122098_122157169310939391_1322605834421578807_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHejrdIy1q4o-kGn6pfFHyV-WHxwVqyzhz5YfHBWrLOHD72MZfkTZlSRoBUnbklAil-4WXzfKibvRwQXvggE_sr&_nc_ohc=XRoGJnNTWGEQ7kNvwEd7MJx&_nc_oc=Adp_Rv44vDzXxE1K8AfllmX6ytBnRrjz0pVDmtItMLPKEZs-CYuDjhDGLM1MljR52T4&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=FceMPetD0M6VoTy1fnNJ-g&_nc_ss=7a3a8&oh=00_Af0OSf_l1apu6akqwmWSbLPcgL5MypJosLT2zqghO0Ov7w&oe=69DE61FD'
    },
    {
      title: 'Geyser Excellence',
      description: 'Energy-efficient geyser installations and 24/7 emergency repairs.',
      icon: <Thermometer className="w-8 h-8" />,
      href: '/services/geysers',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/646926996_122157169082939391_7798697727437464021_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFrthUMcjtxZRQOvkSE6mQjeQc4u7Zh4nN5Bzi7tmHic1ccxCq0D3JZf4ba6rFRWJfl7rjx2-EExmZIV5scyS7O&_nc_ohc=NpzwNOyZ4jIQ7kNvwEuMsuv&_nc_oc=Adoutwpwdpuaj_kevrjY3GWUXlrnm0mBMbPlZSSEGeAhJODBqDKYJKtEkLfpf4beuaQ&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=TlpT7LoUG58Nd01VwcTMkw&_nc_ss=7a3a8&oh=00_Af0WcICbbOB3N20icKfojUDil4GfeHr-3AkCT-46eG7PYw&oe=69DE62BD'
    },
    {
      title: 'General Plumbing',
      description: 'From leak detection to full bathroom renovations with precision.',
      icon: <Wrench className="w-8 h-8" />,
      href: '/services/residential',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/517014096_3128778457270108_8290657581980534966_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=2a1932&_nc_eui2=AeFY_SFpighMBqgwdjvN5RJIzE0XknHiMhbMTReSceIyFn3XLqnssSUqLoXEU3ArSghiunFq5ljU5pR3WjrZ9gZC&_nc_ohc=c5bfPw8AT2oQ7kNvwG-Xr6A&_nc_oc=AdoG1-eC8-6GKbVZ9wnsGDSc4rUoxbJMiHw8Vy-75zFXCAI37tllgbH0J99We0xR51E&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=_1E71Cy7TxaSH2fLk-hyNA&_nc_ss=7a3a8&oh=00_Af39G6jFKDMg0oeWZpRa0Ml0kaiB8ANc3W9g4XDlFy9Swg&oe=69DE7445'
    }
  ];

  const promises = [
    {
      title: 'Qualified Plumbers',
      description: 'Our team consists of PIRB registered professionals with years of experience.',
      icon: <UserCheck className="w-6 h-6" />
    },
    {
      title: 'Fast Response Time',
      description: 'We understand plumbing emergencies can\'t wait. We arrive on time, every time.',
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: 'Transparent Pricing',
      description: 'No hidden costs. Detailed quotes provided before any work begins.',
      icon: <CreditCard className="w-6 h-6" />
    },
    {
      title: 'Reliable Workmanship',
      description: 'We stand by our work with a comprehensive guarantee on all installations.',
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  const reviews = [
    {
      name: 'Sarah Jenkins',
      location: 'Sandton',
      text: 'Go2Plumbing saved us when our geyser burst at 2 AM. Professional, clean, and extremely efficient. Highly recommended!',
      rating: 5
    },
    {
      name: 'David Mokoena',
      location: 'Soweto',
      text: 'Excellent service on our water pump installation. The team was knowledgeable and the pricing was very fair.',
      rating: 5
    },
    {
      name: 'Michael van Wyk',
      location: 'Johannesburg South',
      text: 'The most professional plumbers I have dealt with in Gauteng. Their attention to detail on our bathroom renovation was superb.',
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775804726/5317367-pipes-2672184_1280_wp9bva.jpg" 
            alt="Modern Bathroom"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] mb-6">
                Precision Plumbing.<br />
                <span className="text-brand-red italic font-serif font-normal">Guaranteed Reliability.</span>
              </h1>
              <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
                Professional plumbing services across Soweto and Gauteng. Fast response, qualified plumbers, and reliable workmanship for your home or business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-red text-center text-lg px-10 py-4">
                  Book Now
                </Link>
                <Link to="/emergency" className="btn-outline border-white text-white hover:bg-white hover:text-brand-navy text-center text-lg px-10 py-4">
                  Request Emergency Service
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Trust Badge */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-12 right-12 hidden xl:block bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl"
        >
          <div className="flex items-center gap-4">
            <div className="bg-brand-red p-3 rounded-full">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">PIRB Registered</p>
              <p className="text-white/60 text-sm">Certified Professional Plumbers</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Core Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy">Premium Plumbing Solutions</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-lg text-brand-red mb-6 -mt-14 relative z-10">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link to={service.href} className="flex items-center gap-2 text-brand-navy font-bold text-sm group/link">
                    Learn More 
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Go2 Promise */}
      <section className="py-24 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red/5 skew-x-12 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-8">The Go2 Promise</h3>
              <p className="text-white/70 text-lg leading-relaxed mb-12">
                We don't just fix pipes; we provide peace of mind. Our commitment to excellence has made us the preferred choice for high-end plumbing in Gauteng.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                {promises.map((promise) => (
                  <div key={promise.title} className="flex gap-4">
                    <div className="bg-brand-red/10 p-3 rounded-lg h-fit">
                      <div className="text-brand-red">{promise.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">{promise.title}</h4>
                      <p className="text-sm text-white/50 leading-relaxed">{promise.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border-8 border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Professional Plumber"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Stats Overlay */}
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl text-brand-navy hidden md:block">
                <p className="text-4xl font-display font-extrabold text-brand-red">15+</p>
                <p className="text-sm font-bold uppercase tracking-wider opacity-60">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews / Social Proof */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-navy">What Our Clients Say</h3>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white p-12 rounded-3xl shadow-xl text-center relative"
              >
                <div className="flex justify-center gap-1 mb-8">
                  {[...Array(reviews[activeReview].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-brand-red text-brand-red" />
                  ))}
                </div>
                <p className="text-2xl font-serif italic text-brand-navy leading-relaxed mb-8">
                  "{reviews[activeReview].text}"
                </p>
                <div>
                  <h4 className="text-xl font-bold text-brand-navy">{reviews[activeReview].name}</h4>
                  <p className="text-brand-red font-medium">{reviews[activeReview].location}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-12">
              <button 
                onClick={() => setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length)}
                className="p-3 rounded-full border border-gray-200 hover:bg-brand-navy hover:text-white transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActiveReview((prev) => (prev + 1) % reviews.length)}
                className="p-3 rounded-full border border-gray-200 hover:bg-brand-navy hover:text-white transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-red text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-display font-extrabold mb-8">Ready to experience<br />precision plumbing?</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Join hundreds of satisfied homeowners and businesses across Gauteng who trust Go2Plumbing for all their plumbing needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-brand-navy text-white px-12 py-5 rounded-xl font-bold text-lg hover:bg-brand-accent transition-all shadow-2xl">
              Get a Free Quote
            </Link>
            <a href="tel:+27123456789" className="bg-white text-brand-red px-12 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
