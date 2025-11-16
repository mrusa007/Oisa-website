import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Calendar, Target, TrendingUp, Zap, Flame, Droplets, MessageCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MotivationalQuote } from './motivational-quote';

export function Dashboard() {
  const [waterIntake, setWaterIntake] = useState(1000); // ml
  const waterTarget = 2500; // ml
  const [showChat, setShowChat] = useState(false);
  const [quoteText, setQuoteText] = useState('');
  const fullQuote = "Progress, not perfection.";

  // Mock data for the dashboard
  const todayStats = {
    calories: { consumed: 1650, target: 2000 },
    protein: { consumed: 85, target: 120 },
    workouts: { completed: 1, target: 1 },
    steps: { current: 8500, target: 10000 }
  };

  const streak = 5; // days

  // Letter-by-letter animation for micro quote
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullQuote.length) {
        setQuoteText(fullQuote.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const addWater = (amount: number) => {
    setWaterIntake(prev => Math.min(waterTarget, prev + amount));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Welcome back!</h2>
        <p className="text-muted-foreground">Here's your fitness overview for today</p>
      </div>

      {/* Motivational Quote Section */}
      <MotivationalQuote />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Stats - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Calories</CardTitle>
                <Zap className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl mb-2">{todayStats.calories.consumed}</div>
                <Progress 
                  value={(todayStats.calories.consumed / todayStats.calories.target) * 100} 
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  {todayStats.calories.target - todayStats.calories.consumed} remaining
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Protein</CardTitle>
                <Target className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl mb-2">{todayStats.protein.consumed}g</div>
                <Progress 
                  value={(todayStats.protein.consumed / todayStats.protein.target) * 100} 
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  {todayStats.protein.target - todayStats.protein.consumed}g remaining
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Workouts</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl mb-2">{todayStats.workouts.completed}</div>
                <Progress 
                  value={(todayStats.workouts.completed / todayStats.workouts.target) * 100} 
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  {todayStats.workouts.target - todayStats.workouts.completed} remaining
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Steps</CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl mb-2">{todayStats.steps.current.toLocaleString()}</div>
                <Progress 
                  value={(todayStats.steps.current / todayStats.steps.target) * 100} 
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  {(todayStats.steps.target - todayStats.steps.current).toLocaleString()} remaining
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Meals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Breakfast: Oatmeal with berries', 'Lunch: Grilled chicken salad', 'Snack: Greek yogurt'].map((meal, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span>{meal}</span>
                      <span className="text-primary">350 cal</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today's Workout</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <h3 className="mb-2">Upper Body Strength</h3>
                    <p className="text-sm text-muted-foreground mb-3">45 minutes • Completed</p>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Push-ups: 3x12</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Bench Press: 3x8</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Pull-ups: 3x6</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Sidebar Widgets - 1/3 width */}
        <div className="space-y-6">
          {/* Streak Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-[#ff5757]/20 to-[#ff5757]/5 border-[#ff5757]/30">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  >
                    <Flame className="w-12 h-12 text-[#ff5757]" />
                  </motion.div>
                  <div>
                    <div className="text-2xl">{streak} Day Streak</div>
                    <p className="text-sm text-muted-foreground">Keep it up!</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Water Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-[#3ddc84]/20 to-[#3ddc84]/5 border-[#3ddc84]/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-[#3ddc84]" />
                  Water Intake
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Today</span>
                    <span className="text-sm">{waterIntake}ml / {waterTarget}ml</span>
                  </div>
                  <Progress 
                    value={(waterIntake / waterTarget) * 100} 
                    className="h-2"
                  />
                </div>
                <motion.button
                  onClick={() => addWater(250)}
                  className="w-full py-2 px-4 bg-[#3ddc84]/20 hover:bg-[#3ddc84]/30 border border-[#3ddc84]/30 rounded-lg transition-colors flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Droplets className="w-4 h-4" />
                  Add 250ml
                </motion.button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Micro Motivation Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <p className="text-lg italic min-h-[2rem]">
                    "{quoteText}<span className="animate-pulse">|</span>"
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Floating AI Chat Button */}
      <motion.button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full shadow-[0_8px_30px_rgba(245,194,53,0.4)] flex items-center justify-center z-40"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <MessageCircle className="w-7 h-7 text-[#0a0a0a]" />
      </motion.button>

      {/* AI Chat Panel */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: 20 }}
            className="fixed bottom-28 right-8 w-80 z-40"
          >
            <Card className="border-primary/30 shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <CardHeader className="border-b border-border">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    AI Assistant
                  </CardTitle>
                  <button
                    onClick={() => setShowChat(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground mb-4">
                  How can I help you today?
                </p>
                <motion.button
                  className="w-full text-left p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors text-sm"
                  whileHover={{ x: 4 }}
                >
                  💪 Suggest a workout routine
                </motion.button>
                <motion.button
                  className="w-full text-left p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors text-sm"
                  whileHover={{ x: 4 }}
                >
                  🍎 Create a meal plan
                </motion.button>
                <motion.button
                  className="w-full text-left p-3 bg-muted/50 hover:bg-muted rounded-lg transition-colors text-sm"
                  whileHover={{ x: 4 }}
                >
                  📊 Analyze my progress
                </motion.button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
