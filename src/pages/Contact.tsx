import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Upload, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you'd handle form submission here
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-brand-navy py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#E31B23_0%,transparent_50%)]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold mb-6"
          >
            Contact & <span className="text-brand-red">Booking</span>
          </motion.h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Ready to solve your plumbing issues? Fill out the form below or reach out directly for immediate assistance.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h2 className="text-2xl font-display font-bold text-brand-navy mb-8">Get in Touch</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="bg-gray-50 p-4 rounded-2xl text-brand-red shadow-sm">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Call Us</p>
                      <a href="tel:+27123456789" className="text-lg font-bold text-brand-navy hover:text-brand-red transition-colors">+27 12 345 6789</a>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="bg-gray-50 p-4 rounded-2xl text-brand-red shadow-sm">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Email Us</p>
                      <a href="mailto:info@go2plumbing.co.za" className="text-lg font-bold text-brand-navy hover:text-brand-red transition-colors">info@go2plumbing.co.za</a>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="bg-gray-50 p-4 rounded-2xl text-brand-red shadow-sm">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Our Location</p>
                      <p className="text-lg font-bold text-brand-navy">Gauteng, South Africa</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-navy p-8 rounded-3xl text-white shadow-2xl">
                <h3 className="text-xl font-display font-bold mb-6">Operating Hours</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-white/60">Monday - Friday</span>
                    <span className="font-bold">07:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="text-white/60">Saturday</span>
                    <span className="font-bold">08:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between items-center text-brand-red">
                    <span className="font-bold">Emergency Service</span>
                    <span className="font-bold">24/7 Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 relative">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-brand-navy mb-4">Request Received!</h2>
                    <p className="text-gray-600 text-lg mb-8">
                      Thank you for choosing Go2Plumbing. One of our specialists will contact you within 30 minutes.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="btn-outline"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-3xl font-display font-bold text-brand-navy mb-2">Book a Service</h2>
                    <p className="text-gray-500 mb-10">Fill in the details below and we'll provide a transparent quote faster.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Full Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Phone Number</label>
                          <input 
                            required
                            type="tel" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                            placeholder="+27 12 345 6789"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Email Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Location</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                            placeholder="e.g. Sandton, Soweto"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Service Required</label>
                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all appearance-none">
                          <option>Geyser Repair / Installation</option>
                          <option>Water Pump Service</option>
                          <option>Tank Installation</option>
                          <option>General Plumbing / Leak Detection</option>
                          <option>Industrial / Commercial Project</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Describe the Issue</label>
                        <textarea 
                          rows={4}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all"
                          placeholder="Please provide some details about your plumbing needs..."
                        ></textarea>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-brand-navy uppercase tracking-wider">Upload Photo of Issue</label>
                        <div className="relative">
                          <input 
                            type="file" 
                            id="file-upload"
                            className="hidden" 
                            onChange={handleFileChange}
                            accept="image/*"
                          />
                          <label 
                            htmlFor="file-upload"
                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 hover:border-brand-red transition-all group"
                          >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 text-gray-400 group-hover:text-brand-red mb-2 transition-colors" />
                              <p className="text-sm text-gray-500">
                                {fileName ? <span className="text-brand-red font-bold">{fileName}</span> : "Click to upload or drag and drop"}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">PNG, JPG or WEBP (MAX. 5MB)</p>
                            </div>
                          </label>
                        </div>
                      </div>

                      <button type="submit" className="w-full btn-red py-5 text-lg flex items-center justify-center gap-3">
                        <Send className="w-5 h-5" />
                        Submit Booking Request
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
