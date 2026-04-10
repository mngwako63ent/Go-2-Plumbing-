import ServiceDetail from '../components/ServiceDetail';

export function Geysers() {
  return (
    <ServiceDetail 
      title="Geyser Excellence"
      subtitle="Energy-efficient installations and 24/7 emergency repairs."
      description={`We specialize in high-end geyser solutions for residential and commercial properties. Whether you're looking to upgrade to an energy-efficient solar system or need immediate repair for a burst geyser, our qualified team is ready to assist.

Our geyser services include:
• Emergency burst geyser replacement
• Solar geyser installations and conversions
• Energy-efficient heat pump systems
• Element and thermostat replacements
• Pressure control valve servicing`}
      benefits={[
        "24/7 Emergency Response",
        "PIRB Certified Installations",
        "Energy-Saving Solutions",
        "Comprehensive Workmanship Guarantee"
      ]}
      image="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2000"
      projects={[
        {
          title: "Sandton Luxury Estate",
          description: "Full solar geyser conversion for a 5-bedroom luxury home.",
          image: "https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Apartment Complex",
          description: "Replacement of 12 industrial-grade geysers in Midrand.",
          image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Emergency Repair",
          description: "Rapid response and replacement of a burst geyser in Soweto.",
          image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
        }
      ]}
    />
  );
}

export function WaterManagement() {
  return (
    <ServiceDetail 
      title="Water Management"
      subtitle="Reliable water storage and pump solutions for Gauteng."
      description={`In an environment where water reliability is crucial, we provide robust management solutions. From large-scale tank installations to high-performance pump systems, we ensure your property has a consistent and reliable water supply.

Our solutions focus on:
• Residential and commercial water tank installations (JoJo & more)
• Booster pump and borehole pump systems
• Water filtration and purification
• Rainwater harvesting systems
• Back-up water solutions for load-shedding`}
      benefits={[
        "Consistent Water Pressure",
        "Reliable Back-up Supply",
        "Professional Engineering",
        "Long-term Cost Savings"
      ]}
      image="https://images.unsplash.com/photo-1585704032915-c3400ca1f963?auto=format&fit=crop&q=80&w=2000"
      projects={[
        {
          title: "Industrial Warehouse",
          description: "Installation of 20,000L back-up water system with booster pumps.",
          image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Residential Estate",
          description: "Borehole integration and filtration system for a private residence.",
          image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Commercial Office",
          description: "Emergency water storage solution for a multi-story office block.",
          image: "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?auto=format&fit=crop&q=80&w=800"
        }
      ]}
    />
  );
}

export function IndustrialResidential() {
  return (
    <ServiceDetail 
      title="Industrial & Residential"
      subtitle="Precision plumbing for every scale of property."
      description={`We bridge the gap between high-end residential plumbing and complex industrial installations. Our team is equipped with the tools and expertise to handle everything from luxury bathroom renovations to large-scale commercial pipework.

Our expertise covers:
• Commercial kitchen and laundry plumbing
• Industrial pipework and drainage systems
• Luxury residential bathroom renovations
• Leak detection and non-invasive repairs
• New property development plumbing`}
      benefits={[
        "Scalable Project Management",
        "Advanced Leak Detection",
        "High-End Finishing",
        "Compliance Certification"
      ]}
      image="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=2000"
      projects={[
        {
          title: "Shopping Mall",
          description: "Full maintenance and drainage overhaul for a major retail center.",
          image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Luxury Penthouse",
          description: "Designer bathroom installation with high-end fixtures in Sandton.",
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
        },
        {
          title: "Manufacturing Plant",
          description: "Industrial water cooling system installation and maintenance.",
          image: "https://images.unsplash.com/photo-1585704032915-c3400ca1f963?auto=format&fit=crop&q=80&w=800"
        }
      ]}
    />
  );
}
