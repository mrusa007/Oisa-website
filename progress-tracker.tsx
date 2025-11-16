import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Plus, TrendingUp, TrendingDown, Minus, Flame, Target as TargetIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';

interface WeightEntry {
  date: string;
  weight: number;
}

interface WorkoutEntry {
  date: string;
  duration: number;
  calories: number;
}

interface ProgressTrackerProps {
  accessToken: string;
}

export function ProgressTracker({ accessToken }: ProgressTrackerProps) {
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [workoutData, setWorkoutData] = useState<WorkoutEntry[]>([
    { date: '2024-03-01', duration: 45, calories: 350 },
    { date: '2024-03-02', duration: 60, calories: 480 },
    { date: '2024-03-03', duration: 30, calories: 280 },
    { date: '2024-03-04', duration: 50, calories: 400 },
    { date: '2024-03-05', duration: 40, calories: 320 },
    { date: '2024-03-06', duration: 55, calories: 450 },
    { date: '2024-03-07', duration: 35, calories: 300 },
  ]);

  const [newWeight, setNewWeight] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadWeightEntries();
    loadWorkouts();
  }, []);

  const loadWeightEntries = async () => {
    try {
      setIsLoading(true);
      const response = await api.getWeightEntries(accessToken);
      setWeightEntries(response.weightEntries || []);
    } catch (error) {
      console.error('Error loading weight entries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadWorkouts = async () => {
    try {
      const response = await api.getWorkouts(accessToken);
      setWorkoutData(response.workouts || []);
    } catch (error) {
      console.error('Error loading workouts:', error);
    }
  };

  const addWeightEntry = async () => {
    if (newWeight && newDate) {
      try {
        await api.saveWeight(parseFloat(newWeight), newDate, accessToken);
        const entry = { date: newDate, weight: parseFloat(newWeight) };
        setWeightEntries(prev => [...prev, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        setNewWeight('');
        setNewDate(new Date().toISOString().split('T')[0]);
      } catch (error) {
        console.error('Error saving weight entry:', error);
      }
    }
  };

  const currentWeight = weightEntries[weightEntries.length - 1]?.weight || 0;
  const previousWeight = weightEntries[weightEntries.length - 2]?.weight || currentWeight;
  const weightChange = currentWeight - previousWeight;

  const totalWorkouts = workoutData.length;
  const avgDuration = workoutData.reduce((sum, workout) => sum + workout.duration, 0) / totalWorkouts;
  const totalCalories = workoutData.reduce((sum, workout) => sum + workout.calories, 0);

  const bodyMeasurements = [
    { label: 'Chest', value: '42"', change: '+0.5"' },
    { label: 'Waist', value: '32"', change: '-1"' },
    { label: 'Arms', value: '15"', change: '+0.3"' },
    { label: 'Thighs', value: '24"', change: '+0.2"' },
  ];

  // Circular progress data
  const goalProgress = 75; // percentage
  const weeklyGoal = {
    current: 5,
    target: 7
  };
  const streakDays = 12;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Your Progress</h2>
        <p className="text-muted-foreground">Monitor your fitness journey and achievements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Current Weight</CardTitle>
            {weightChange > 0 ? (
              <TrendingUp className="h-4 w-4 text-destructive" />
            ) : (
              <TrendingDown className="h-4 w-4 text-primary" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-2">{currentWeight} lbs</div>
            <p className="text-xs text-muted-foreground">
              {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} lbs from last entry
            </p>
          </CardContent>
        </Card>

        {/* Streak Card */}
        <Card className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border-orange-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-2 text-orange-500">{streakDays} days</div>
            <p className="text-xs text-muted-foreground">
              Keep it going!
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Weekly Workouts</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-2">{totalWorkouts}</div>
            <p className="text-xs text-muted-foreground">
              Avg {avgDuration.toFixed(0)} minutes per session
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Calories Burned</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-2">{totalCalories}</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Circular Progress and Weekly Goal Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Circular Progress Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Monthly Goal Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted/20"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - goalProgress / 100)}`}
                  className="text-primary"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl text-primary">{goalProgress}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goal Section */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Weekly Goal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <TargetIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl">{weeklyGoal.current}/{weeklyGoal.target}</div>
                  <div className="text-sm text-muted-foreground">Workouts completed</div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="text-primary">{Math.round((weeklyGoal.current / weeklyGoal.target) * 100)}%</span>
              </div>
              <Progress value={(weeklyGoal.current / weeklyGoal.target) * 100} className="h-3" />
            </div>
            <div className="grid grid-cols-7 gap-2">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className={`h-8 rounded ${
                    i < weeklyGoal.current 
                      ? 'bg-primary' 
                      : 'bg-muted/30'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="weight" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="weight">Weight Progress</TabsTrigger>
          <TabsTrigger value="workouts">Workout Stats</TabsTrigger>
          <TabsTrigger value="measurements">Body Measurements</TabsTrigger>
        </TabsList>

        <TabsContent value="weight" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl">Weight Tracking</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Entry
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Weight Entry</DialogTitle>
                  <DialogDescription>
                    Record your current weight to track your progress over time.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="weight">Weight (lbs)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="Enter weight"
                      value={newWeight}
                      onChange={(e) => setNewWeight(e.target.value)}
                    />
                  </div>
                  <Button onClick={async () => await addWeightEntry()} className="w-full">
                    Add Entry
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weight Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weightEntries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#fff"
                    tick={{ fill: '#fff' }}
                  />
                  <YAxis 
                    stroke="#fff"
                    tick={{ fill: '#fff' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#ffd700" 
                    strokeWidth={2}
                    dot={{ fill: '#ffd700' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workouts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Workout Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={workoutData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#fff"
                    tick={{ fill: '#fff' }}
                  />
                  <YAxis 
                    stroke="#fff"
                    tick={{ fill: '#fff' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="duration" fill="#ffd700" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Duration by Day</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workoutData.map((workout, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>{new Date(workout.date).toLocaleDateString()}</span>
                      <span className="text-primary">{workout.duration} min</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Calories Burned</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workoutData.map((workout, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <span>{new Date(workout.date).toLocaleDateString()}</span>
                      <span className="text-primary">{workout.calories} cal</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="measurements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bodyMeasurements.map((measurement, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">{measurement.label}</CardTitle>
                  {measurement.change.startsWith('+') ? (
                    <TrendingUp className="h-4 w-4 text-primary" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-primary" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl mb-2">{measurement.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {measurement.change} from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Body Composition Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <h4 className="mb-2">Current Goals</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Target Weight:</span>
                      <span className="text-primary">170 lbs</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Body Fat %:</span>
                      <span className="text-primary">12%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Muscle Mass:</span>
                      <span className="text-primary">150 lbs</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}