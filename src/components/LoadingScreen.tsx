import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
    >
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-6 px-4"
      >
        <div className="flex items-center justify-center mb-4">
          <img 
            src="https://res.cloudinary.com/dm7sxhaeb/image/upload/v1775805455/516614186_3128774060603881_4489100701140181236_n_nfyuwd.jpg" 
            alt="Go2Plumbing Logo" 
            className="h-24 md:h-32 w-auto object-contain rounded-2xl shadow-xl"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-48 md:w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-brand-red rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
