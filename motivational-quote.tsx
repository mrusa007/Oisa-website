import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const quotes = [
  "The only bad workout is the one that didn't happen.",
  "Strength doesn't come from what you can do.",
  "Push yourself because no one else will.",
  "Success starts with self-discipline.",
  "Your body can stand almost anything.",
];

export function MotivationalQuote() {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-primary/20 p-8">
      <div className="relative z-10">
        <div className="flex flex-wrap justify-center gap-2">
          {quote.split('').map((char, index) => (
            <motion.span
              key={`${quote}-${index}`}
              initial={{ 
                opacity: 0,
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
                scale: 0
              }}
              animate={{ 
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.03,
                ease: [0.4, 0, 0.2, 1]
              }}
              className={char === ' ' ? 'inline-block w-2' : 'inline-block'}
            >
              <span className="text-2xl md:text-3xl lg:text-4xl text-foreground">
                {char === ' ' ? '\u00A0' : char}
              </span>
            </motion.span>
          ))}
        </div>
      </div>
      
      {/* Decorative gradient orb */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-0" />
    </div>
  );
}
