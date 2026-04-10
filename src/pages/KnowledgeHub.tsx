import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';

export default function KnowledgeHub() {
  const articles = [
    {
      id: 1,
      title: 'How to prepare your geyser for winter',
      excerpt: 'Winter in Gauteng can be harsh on your plumbing. Learn the essential steps to protect your geyser and save on energy costs.',
      author: 'Go2Plumbing Team',
      date: 'May 15, 2025',
      category: 'Maintenance',
      image: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/646835303_122157169166939391_8457108247159986795_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeE9jrHDew-r0GqUCu7a2jKsVfKgLDPdctpV8qAsM91y2u8pgp8Th3v8LUEolv-huaiRf3DPMp6AJoc2pc7qsxYq&_nc_ohc=zzCO8R-x04oQ7kNvwHvnUhW&_nc_oc=Adr0CQFPiP-tsDSdwR5xRXcKVeDqdWFqEnWuSQ5lD2FXcph2a1JwgZtBHjl49-DBU8Y&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=jGfyO0Tu0WM0iX-RydrzAw&_nc_ss=7a3a8&oh=00_Af1u6-VpYqWCW1tVDMaEs9CiO91yxv6Yvmhtro_NFhLQUw&oe=69DE55B9'
    },
    {
      id: 2,
      title: '5 signs your water pump needs servicing',
      excerpt: 'Don\'t wait for a total failure. Recognize these early warning signs to avoid costly repairs and water interruptions.',
      author: 'Technical Dept',
      date: 'June 02, 2025',
      category: 'Water Management',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775804118/balouriarajesh-tap-8342704_1920_rv9as9.jpg'
    },
    {
      id: 3,
      title: 'How to prevent burst pipes during cold snaps',
      excerpt: 'Frozen pipes are a major cause of property damage. Here is our expert guide on insulation and prevention techniques.',
      author: 'Go2Plumbing Team',
      date: 'June 20, 2025',
      category: 'Emergency Prep',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775804208/reliablemidget-plumbing-709631_1280_d581np.jpg'
    },
    {
      id: 4,
      title: 'The benefits of solar geyser installations',
      excerpt: 'Switching to solar isn\'t just good for the environment—it\'s great for your wallet. Explore the ROI of solar geysers in SA.',
      author: 'Sustainability Expert',
      date: 'July 10, 2025',
      category: 'Energy Efficiency',
      image: 'https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775804486/Picture1_ew9wst.jpg'
    }
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-navy py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold mb-6"
            >
              Knowledge <span className="text-brand-red italic font-serif font-normal">Hub</span>
            </motion.h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Expert advice, maintenance tips, and industry insights to help you manage your plumbing systems efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Articles Grid */}
            <div className="lg:w-2/3 space-y-16">
              {articles.map((article, index) => (
                <motion.article 
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group grid md:grid-cols-2 gap-8 items-center"
                >
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden relative">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {article.author}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <Link to={`/knowledge-hub/${article.id}`} className="inline-flex items-center gap-2 text-brand-navy font-bold group/link">
                      Read Full Article 
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-12">
              {/* Search */}
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <h3 className="text-xl font-display font-bold text-brand-navy mb-6">Search Articles</h3>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search topics..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                  />
                  <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <h3 className="text-xl font-display font-bold text-brand-navy mb-6">Categories</h3>
                <div className="flex flex-wrap gap-3">
                  {['Maintenance', 'Water Management', 'Emergency Prep', 'Energy Efficiency', 'Industrial', 'Residential'].map(cat => (
                    <button key={cat} className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:border-brand-red hover:text-brand-red transition-all">
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-brand-navy p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-brand-red/20 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-xl font-display font-bold mb-4 relative z-10">Stay Informed</h3>
                <p className="text-white/60 text-sm mb-6 relative z-10">Get the latest plumbing tips and energy-saving advice delivered to your inbox.</p>
                <form className="space-y-3 relative z-10">
                  <input 
                    type="email" 
                    placeholder="Your email address"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                  />
                  <button className="w-full btn-red py-3 text-sm">Subscribe Now</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
