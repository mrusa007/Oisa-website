import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Dumbbell, Heart, Zap, Home, Users, Trophy, Activity, Flame, Droplets } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
}

interface OnboardingData {
  gender: 'male' | 'female' | '';
  age: number;
  height: number;
  weight: number;
  goal: 'lose-weight' | 'build-muscle' | 'stay-fit' | '';
  workoutPreferences: string[];
  bodyType: 'slim' | 'athletic' | 'muscular' | 'toned' | '';
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    gender: '',
    age: 25,
    height: 170,
    weight: 70,
    goal: '',
    workoutPreferences: [],
    bodyType: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [prevBMICategory, setPrevBMICategory] = useState('');

  const progress = ((step) / 7) * 100;

  const nextStep = () => {
    if (step < 7) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onComplete(data);
    }, 3000);
  };

  // Calculate BMI
  const bmi = data.weight / ((data.height / 100) ** 2);
  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: '#5bb8ff' };
    if (bmi < 25) return { text: 'Healthy', color: '#3ddc84' };
    if (bmi < 30) return { text: 'Overweight', color: '#f7b32b' };
    return { text: 'Obese', color: '#ff5757' };
  };
  const bmiCategory = getBMICategory(bmi);

  // Get age emoji - using lucide icons conceptually but we'll render text for simplicity
  const getAgeEmoji = (age: number) => {
    if (age < 13) return '👶';
    if (age < 20) return '🧒';
    if (age < 40) return '🧑';
    if (age < 60) return '🧔';
    return '👴';
  };

  return (
    <div className="min-h-screen bg-[#0e0f12] text-[#e7ebf3] overflow-hidden relative">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Progress Bar */}
      {step > 0 && !isGenerating && (
        <div className="fixed top-0 left-0 right-0 z-50">
          <div className="h-1 bg-[#2a3142]">
            <motion.div
              className="h-full relative"
              style={{
                background: 'linear-gradient(90deg, #f5c235, #f3a421)',
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {/* Comet head */}
              <div 
                className="absolute right-0 top-0 bottom-0 w-12"
                style={{
                  background: 'linear-gradient(90deg, transparent, #fff)',
                  filter: 'blur(4px)',
                }}
              />
            </motion.div>
          </div>
          <div className="absolute top-4 right-6 text-sm text-[#9aa3b2]">
            {step}/7
          </div>
        </div>
      )}

      {/* Loading Screen */}
      <AnimatePresence>
        {isGenerating && (
          <GeneratingScreen />
        )}
      </AnimatePresence>

      {/* Onboarding Steps */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <SplashScreen key="splash" onBegin={nextStep} />
          )}

          {step === 1 && (
            <GenderScreen
              key="gender"
              value={data.gender}
              onChange={(gender) => setData({ ...data, gender })}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 2 && (
            <AgeScreen
              key="age"
              value={data.age}
              onChange={(age) => setData({ ...data, age })}
              onNext={nextStep}
              onBack={prevStep}
              emoji={getAgeEmoji(data.age)}
            />
          )}

          {step === 3 && (
            <MeasurementsScreen
              key="measurements"
              height={data.height}
              weight={data.weight}
              onHeightChange={(height) => setData({ ...data, height })}
              onWeightChange={(weight) => setData({ ...data, weight })}
              bmi={bmi}
              bmiCategory={bmiCategory}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 4 && (
            <GoalScreen
              key="goal"
              value={data.goal}
              onChange={(goal) => setData({ ...data, goal })}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 5 && (
            <WorkoutScreen
              key="workout"
              value={data.workoutPreferences}
              onChange={(workoutPreferences) => setData({ ...data, workoutPreferences })}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 6 && (
            <BodyTypeScreen
              key="bodytype"
              value={data.bodyType}
              onChange={(bodyType) => setData({ ...data, bodyType })}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 7 && (
            <SummaryScreen
              key="summary"
              data={data}
              onGenerate={handleComplete}
              onBack={prevStep}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Animated Title Component
function AnimatedTitle({ text }: { text: string }) {
  const words = text.split(' ');
  
  return (
    <h2 className="text-4xl text-center mb-12">
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-3">
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={charIndex}
              className="inline-block"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: (wordIndex * word.length + charIndex) * 0.03,
                duration: 0.3,
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h2>
  );
}

// Particle Background Component with parallax
function ParticleBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => {
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        const speedFactor = 0.15 + Math.random() * 0.1;
        
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${initialX}%`,
              top: `${initialY}%`,
              x: mouseX,
              y: mouseY,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {i % 4 === 0 && <Dumbbell className="w-4 h-4 text-[#f5c235] opacity-25" />}
            {i % 4 === 1 && <Heart className="w-3 h-3 text-[#f3a421] opacity-30" />}
            {i % 4 === 2 && <Zap className="w-3 h-3 text-[#f5c235] opacity-25" />}
            {i % 4 === 3 && <div className="w-2 h-2 rounded-full bg-[#f3a421] opacity-30" />}
          </motion.div>
        );
      })}
    </div>
  );
}

// LogoMark Component
function LogoMark() {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      {/* Stethoscope-Heart Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="drop-shadow-[0_0_15px_rgba(245,194,53,0.4)]">
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5c235" />
              <stop offset="100%" stopColor="#f3a421" />
            </linearGradient>
          </defs>
          {/* Heart */}
          <path 
            d="M24 42C24 42 6 30 6 18C6 12 10 8 15 8C18 8 21 10 24 13C27 10 30 8 33 8C38 8 42 12 42 18C42 30 24 42 24 42Z" 
            stroke="url(#logoGradient)" 
            strokeWidth="2" 
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stethoscope */}
          <circle cx="16" cy="14" r="3" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />
          <path d="M16 17 L16 28 Q16 32 20 32 L28 32 Q32 32 32 28 L32 22" stroke="url(#logoGradient)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="18" r="3" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />
        </svg>
      </motion.div>
      
      {/* Wordmark */}
      <motion.h1 
        className="text-7xl"
        style={{
          background: 'linear-gradient(135deg, #f5c235, #f3a421)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 20px rgba(245, 194, 53, 0.25))',
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Oisa
      </motion.h1>
    </div>
  );
}

// Splash Screen
function SplashScreen({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.div
      className="text-center max-w-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
    >
      <LogoMark />
      
      <motion.p
        className="text-xl text-[#9aa3b2] mb-12 opacity-60"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        Your body. Your journey. Personalized with AI.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-center"
      >
        <PrimaryButton onClick={onBegin}>
          Begin
        </PrimaryButton>
      </motion.div>
    </motion.div>
  );
}

// Gender Selection Screen
function GenderScreen({ value, onChange, onNext, onBack }: any) {
  return (
    <motion.div
      className="w-full max-w-2xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="Select Your Gender" />
      
      <div className="grid grid-cols-2 gap-6 mb-8">
        <SelectionCard
          selected={value === 'male'}
          onClick={() => onChange('male')}
          icon={<Users className="w-12 h-12" />}
          label="Male"
        />
        <SelectionCard
          selected={value === 'female'}
          onClick={() => onChange('female')}
          icon={<Users className="w-12 h-12" />}
          label="Female"
        />
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} disabled={!value} />
    </motion.div>
  );
}

// Age Selection Screen
function AgeScreen({ value, onChange, onNext, onBack, emoji }: any) {
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startValue, setStartValue] = useState(value);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartY(e.clientY);
    setStartValue(value);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const delta = Math.floor((startY - e.clientY) / 3);
      const newValue = Math.max(10, Math.min(100, startValue + delta));
      onChange(newValue);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <motion.div
      className="w-full max-w-2xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="What's Your Age?" />
      
      <div className="flex items-center justify-center gap-8 mb-12">
        <motion.button
          onClick={() => onChange(Math.max(10, value - 1))}
          className="w-16 h-16 rounded-full bg-[#14171e] hover:bg-[#1a1f2e] border-2 border-[#2a3142] flex items-center justify-center text-[#e7ebf3] shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="text-2xl">−</span>
        </motion.button>
        
        <div className="text-center">
          <motion.div
            key={emoji}
            className="text-7xl mb-4 cursor-ns-resize select-none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {emoji}
          </motion.div>
          <div 
            className="text-6xl cursor-ns-resize select-none" 
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {value}
          </div>
          <div className="text-[#9aa3b2] mt-2">years old</div>
        </div>
        
        <motion.button
          onClick={() => onChange(Math.min(100, value + 1))}
          className="w-16 h-16 rounded-full bg-[#14171e] hover:bg-[#1a1f2e] border-2 border-[#2a3142] flex items-center justify-center text-[#e7ebf3] shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="text-2xl">+</span>
        </motion.button>
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} />
    </motion.div>
  );
}

// Measurements Screen
function MeasurementsScreen({ height, weight, onHeightChange, onWeightChange, bmi, bmiCategory, onNext, onBack }: any) {
  return (
    <motion.div
      className="w-full max-w-3xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="Your Body Measurements" />
      
      <div className="grid md:grid-cols-2 gap-12 mb-8">
        <div>
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-4">
                <label className="text-[#9aa3b2]">Height</label>
                <span className="text-[#f5c235]">{height} cm</span>
              </div>
              <div className="relative">
                <Slider
                  value={[height]}
                  onValueChange={([val]) => onHeightChange(val)}
                  min={120}
                  max={220}
                  step={1}
                  className="[&_[role=slider]]:w-6 [&_[role=slider]]:h-6 [&_[role=slider]]:bg-[#f5c235] [&_[role=slider]]:border-2 [&_[role=slider]]:border-[#f3a421] [&_[role=slider]]:shadow-[0_4px_12px_rgba(245,194,53,0.4)]"
                />
                <div className="flex justify-between text-xs text-[#9aa3b2] mt-2">
                  <span>120</span>
                  <span>170</span>
                  <span>220</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <label className="text-[#9aa3b2]">Weight</label>
                <span className="text-[#f5c235]">{weight} kg</span>
              </div>
              <div className="relative">
                <Slider
                  value={[weight]}
                  onValueChange={([val]) => onWeightChange(val)}
                  min={30}
                  max={200}
                  step={1}
                  className="[&_[role=slider]]:w-6 [&_[role=slider]]:h-6 [&_[role=slider]]:bg-[#f5c235] [&_[role=slider]]:border-2 [&_[role=slider]]:border-[#f3a421] [&_[role=slider]]:shadow-[0_4px_12px_rgba(245,194,53,0.4)]"
                />
                <div className="flex justify-between text-xs text-[#9aa3b2] mt-2">
                  <span>30</span>
                  <span>115</span>
                  <span>200</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <BMIGauge bmi={bmi} category={bmiCategory} />
        </div>
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} />
    </motion.div>
  );
}

// BMI Gauge Component - reduced glow
function BMIGauge({ bmi, category }: { bmi: number; category: { text: string; color: string } }) {
  const percentage = Math.min(100, (bmi / 40) * 100);
  
  return (
    <div className="relative w-48 h-48">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r="80"
          fill="none"
          stroke="rgba(42,49,66,0.5)"
          strokeWidth="8"
        />
        <motion.circle
          cx="96"
          cy="96"
          r="80"
          fill="none"
          stroke={category.color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 80}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
          animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - percentage / 100) }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            filter: `drop-shadow(0 0 4px ${category.color})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl">{bmi.toFixed(1)}</div>
        <div className="text-sm text-[#9aa3b2]">BMI</div>
        <div className="text-sm mt-2" style={{ color: category.color }}>
          {category.text}
        </div>
      </div>
    </div>
  );
}

// Goal Screen
function GoalScreen({ value, onChange, onNext, onBack }: any) {
  const goals = [
    { id: 'lose-weight', icon: Flame, title: 'Lose Weight', desc: 'Burn calories and stay light' },
    { id: 'build-muscle', icon: Dumbbell, title: 'Build Muscle', desc: 'Increase strength and mass' },
    { id: 'stay-fit', icon: Zap, title: 'Stay Fit', desc: 'Maintain balance' },
  ];

  return (
    <motion.div
      className="w-full max-w-3xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="What's Your Fitness Goal?" />
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {goals.map((goal) => (
          <SelectionCard
            key={goal.id}
            selected={value === goal.id}
            onClick={() => onChange(goal.id)}
            icon={<goal.icon className="w-12 h-12" />}
            label={goal.title}
            description={goal.desc}
          />
        ))}
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} disabled={!value} />
    </motion.div>
  );
}

// Workout Preference Screen
function WorkoutScreen({ value, onChange, onNext, onBack }: any) {
  const preferences = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'gym', label: 'Gym', icon: Dumbbell },
    { id: 'yoga', label: 'Yoga', icon: Activity },
    { id: 'outdoor', label: 'Outdoor', icon: Trophy },
  ];

  const togglePreference = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((v: string) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <motion.div
      className="w-full max-w-3xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <div className="mb-4">
        <AnimatedTitle text="Where Do You Prefer to Work Out?" />
      </div>
      <p className="text-center text-[#9aa3b2] mb-12">Select all that apply</p>
      
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {preferences.map((pref) => {
          const Icon = pref.icon;
          return (
            <motion.button
              key={pref.id}
              onClick={() => togglePreference(pref.id)}
              className={`
                px-8 py-4 rounded-[20px] border-2 transition-all flex items-center gap-3
                ${value.includes(pref.id)
                  ? 'border-[#f5c235] bg-[#f5c235]/10'
                  : 'border-[#2a3142] bg-[#14171e]'
                }
              `}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={value.includes(pref.id) ? {
                boxShadow: '0 8px 30px rgba(245, 194, 53, 0.2)',
              } : {}}
            >
              <Icon className="w-5 h-5" />
              <span>{pref.label}</span>
            </motion.button>
          );
        })}
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} disabled={value.length === 0} />
    </motion.div>
  );
}

// Body Type Screen
function BodyTypeScreen({ value, onChange, onNext, onBack }: any) {
  const bodyTypes = [
    { id: 'slim', label: 'Slim', desc: 'Lean and light' },
    { id: 'athletic', label: 'Athletic', desc: 'Balanced and toned' },
    { id: 'muscular', label: 'Muscular', desc: 'Strong and powerful' },
    { id: 'toned', label: 'Toned', desc: 'Defined and fit' },
  ];

  return (
    <motion.div
      className="w-full max-w-4xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="Your Desired Body Type" />
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {bodyTypes.map((type) => (
          <BodyTypeCard
            key={type.id}
            selected={value === type.id}
            onClick={() => onChange(type.id)}
            label={type.label}
            description={type.desc}
          />
        ))}
      </div>

      <NavigationButtons onBack={onBack} onNext={onNext} disabled={!value} />
    </motion.div>
  );
}

// Body Type Card with silhouette
function BodyTypeCard({ selected, onClick, label, description }: any) {
  return (
    <motion.button
      onClick={onClick}
      className={`
        relative p-6 rounded-[20px] border-2 transition-all
        ${selected
          ? 'border-[#f5c235] bg-[#f5c235]/10'
          : 'border-[#2a3142] bg-[#14171e]'
        }
      `}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={selected ? {
        boxShadow: '0 8px 30px rgba(245, 194, 53, 0.2)',
      } : {}}
    >
      {selected && (
        <motion.div
          className="absolute -top-3 -right-3 w-8 h-8 bg-[#f5c235] rounded-full flex items-center justify-center text-[#0e0f12]"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
        >
          ✓
        </motion.div>
      )}
      
      <div className="h-32 mb-4 flex items-center justify-center">
        <motion.div 
          className="w-16 h-32 rounded-full transition-all"
          style={{
            background: selected 
              ? 'linear-gradient(180deg, #f5c235, #f3a421)'
              : 'rgba(42,49,66,0.5)',
          }}
          animate={selected ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.4 }}
        />
      </div>
      
      <div className="text-center">
        <div className="mb-2">{label}</div>
        <div className="text-sm text-[#9aa3b2]">{description}</div>
      </div>
    </motion.button>
  );
}

// Summary Screen
function SummaryScreen({ data, onGenerate, onBack }: any) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onGenerate();
    }, 1200);
  };

  return (
    <motion.div
      className="w-full max-w-2xl"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <AnimatedTitle text="Your Profile Summary" />
      
      <div className="bg-[#14171e] rounded-[20px] p-8 border-2 border-[#2a3142] mb-8 space-y-4 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
        <SummaryRow label="Gender" value={data.gender} />
        <SummaryRow label="Age" value={`${data.age} years`} />
        <SummaryRow label="Height" value={`${data.height} cm`} />
        <SummaryRow label="Weight" value={`${data.weight} kg`} />
        <SummaryRow label="Goal" value={data.goal.replace('-', ' ')} />
        <SummaryRow label="Workout Places" value={data.workoutPreferences.join(', ')} />
        <SummaryRow label="Body Type" value={data.bodyType} />
      </div>

      <NavigationButtons 
        onBack={onBack} 
        onNext={handleGenerate}
        nextLabel={isGenerating ? "Generating..." : "Generate Plan"}
        disabled={isGenerating}
      />
    </motion.div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-[#2a3142] last:border-0">
      <span className="text-[#9aa3b2]">{label}</span>
      <span className="capitalize text-[#e7ebf3]">{value}</span>
    </div>
  );
}

// Generating Screen
function GeneratingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    'Analyzing your profile…',
    'Tailoring workouts…',
    'Preparing your meal plan…',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 bg-[#0e0f12] z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245, 194, 53, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245, 194, 53, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#f5c235] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 150 - 75],
              y: [0, Math.random() * 150 - 75],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={messageIndex}
            className="text-2xl mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {messages[messageIndex]}
          </motion.div>
        </AnimatePresence>

        <div className="w-64 h-1 bg-[#2a3142] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#f5c235] to-[#f3a421] rounded-full"
            style={{
              boxShadow: '0 0 12px rgba(245, 194, 53, 0.4)',
            }}
            animate={{
              width: ['0%', '100%'],
            }}
            transition={{
              duration: 3,
              ease: 'linear',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// Selection Card Component
function SelectionCard({ selected, onClick, icon, label, description }: any) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative p-8 rounded-[20px] border-2 transition-all
        ${selected
          ? 'border-[#f5c235] bg-[#f5c235]/10'
          : 'border-[#2a3142] bg-[#14171e]'
        }
      `}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      style={selected ? {
        boxShadow: '0 8px 30px rgba(245, 194, 53, 0.2)',
      } : {}}
    >
      {selected && (
        <motion.div
          className="absolute -top-3 -right-3 w-8 h-8 bg-[#f5c235] rounded-full flex items-center justify-center text-[#0e0f12]"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
        >
          ✓
        </motion.div>
      )}
      
      <motion.div
        className="mb-4 flex justify-center text-[#f5c235]"
        animate={{ 
          y: isHovered ? -6 : 0,
          rotate: isHovered ? 3 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        {icon}
      </motion.div>
      
      <div className="text-center">
        <div className="text-xl mb-2">{label}</div>
        {description && (
          <div className="text-sm text-[#9aa3b2]">{description}</div>
        )}
      </div>
    </motion.button>
  );
}

// Primary Button Component with shine sweep
function PrimaryButton({ children, onClick, disabled = false }: any) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={disabled}
      className="relative px-12 py-4 rounded-full overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      <div 
        className="absolute inset-0 transition-opacity"
        style={{
          background: 'linear-gradient(135deg, #f5c235, #f3a421)',
          opacity: isHovered ? 1 : 0.95,
        }}
      />
      
      {/* Shine sweep effect */}
      {!disabled && isHovered && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
          }}
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        />
      )}
      
      <span className="relative text-[#0e0f12] z-10">{children}</span>
      
      {!disabled && (
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            boxShadow: '0 0 30px rgba(245, 194, 53, 0.6)',
          }}
        />
      )}
    </motion.button>
  );
}

// Navigation Buttons - Continue centered, Back below
function NavigationButtons({ onBack, onNext, disabled = false, nextLabel = 'Continue' }: any) {
  return (
    <div className="flex flex-col items-center gap-4">
      <PrimaryButton onClick={onNext} disabled={disabled}>
        {nextLabel}
      </PrimaryButton>
      <button
        onClick={onBack}
        className="text-sm text-[#9aa3b2] hover:text-[#e7ebf3] transition-colors opacity-80"
      >
        Back
      </button>
    </div>
  );
}
