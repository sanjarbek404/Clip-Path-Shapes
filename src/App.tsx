import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Zap, Heart, Cloud } from 'lucide-react';

const cards = [
  {
    id: 1,
    title: 'Hexagon Core',
    description: 'A balanced and symmetrical structure representing stability.',
    icon: Zap,
    color: 'from-violet-600 to-indigo-600',
    clipPath: 'polygon(50% 0%, 100% 8%, 100% 92%, 50% 100%, 0% 92%, 0% 8%)',
  },
  {
    id: 2,
    title: 'Slanted Dynamics',
    description: 'Forward-moving and energetic design for modern interfaces.',
    icon: ArrowRight,
    color: 'from-emerald-500 to-teal-600',
    clipPath: 'polygon(0 0, 100% 8%, 100% 100%, 0 92%)',
  },
  {
    id: 3,
    title: 'Shield Guard',
    description: 'Protective and secure layout emphasizing safety.',
    icon: Shield,
    color: 'from-rose-500 to-red-600',
    clipPath: 'polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)',
  },
  {
    id: 4,
    title: 'Beveled Edge',
    description: 'Smooth cut corners providing a sleek, mechanical look.',
    icon: Star,
    color: 'from-amber-500 to-orange-600',
    clipPath: 'polygon(12% 0, 88% 0, 100% 12%, 100% 88%, 88% 100%, 12% 100%, 0 88%, 0 12%)',
  },
  {
    id: 5,
    title: 'Corner Cut',
    description: 'Asymmetrical and bold presentation for unique content.',
    icon: Heart,
    color: 'from-pink-500 to-rose-600',
    clipPath: 'polygon(0 0, 75% 0, 100% 25%, 100% 100%, 0 100%)',
  },
  {
    id: 6,
    title: 'Chevron Fold',
    description: 'Inward folding top and bottom edges for a ribbon effect.',
    icon: Cloud,
    color: 'from-cyan-500 to-blue-600',
    clipPath: 'polygon(0 0, 50% 8%, 100% 0, 100% 100%, 50% 92%, 0 100%)',
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 lg:p-20 font-sans relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight"
          >
            Clip-Path <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Shapes</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            A collection of 6 unique card designs using CSS clip-path for interesting geometric shapes and smooth hover animations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group"
            >
              {/* Shadow/Glow effect behind the card */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500`}
                style={{ clipPath: card.clipPath }}
              />

              {/* The Card */}
              <motion.div
                whileHover={{ scale: 1.03, y: -8 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`relative h-[340px] w-full flex flex-col justify-end p-8 pb-10 cursor-pointer bg-gradient-to-br ${card.color} overflow-hidden`}
                style={{ clipPath: card.clipPath }}
              >
                {/* Inner overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                
                {/* Decorative background element */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors duration-700" />

                <div className="relative z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border border-white/20 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500 shadow-xl">
                    <card.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">{card.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/95 transition-colors duration-500">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
