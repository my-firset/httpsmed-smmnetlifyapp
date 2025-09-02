import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Facebook, Twitter, MessageCircle } from 'lucide-react';

const icons = [
  { icon: Instagram, color: '#E4405F' },
  { icon: Youtube, color: '#FF0000' },
  { icon: Facebook, color: '#1877F2' },
  { icon: Twitter, color: '#1DA1F2' },
  { icon: MessageCircle, color: '#25D366' },
];

const FallingIcons: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-10">
      {Array.from({ length: 15 }).map((_, i) => {
        const IconComponent = icons[i % icons.length].icon;
        const color = icons[i % icons.length].color;
        const duration = Math.random() * 5 + 10; // 10 to 15 seconds
        const delay = Math.random() * 10;
        const xStart = Math.random() * 100;
        const xEnd = xStart + (Math.random() - 0.5) * 40;
        const size = Math.random() * 20 + 15;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${xStart}vw`,
              top: `-${size}px`,
              color: color,
            }}
            animate={{
              y: '100vh',
              x: [`${xStart}vw`, `${xEnd}vw`],
              rotate: [0, Math.random() * 360],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear',
            }}
          >
            <IconComponent style={{ width: size, height: size }} opacity={0.3} />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FallingIcons;
