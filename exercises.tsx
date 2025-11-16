import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, Clock, Target, Play, Star, PlayCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number;
  targetMuscles: string[];
  description: string;
  instructions: string[];
  sets?: number;
  reps?: string;
  thumbnail?: string;
}

export function Exercises() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const exercises: Exercise[] = [
    {
      id: '1',
      name: 'Push-ups',
      category: 'Chest',
      difficulty: 'Beginner',
      duration: 5,
      targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
      description: 'A fundamental bodyweight exercise that builds upper body strength.',
      instructions: [
        'Start in a plank position with hands shoulder-width apart',
        'Lower your body until chest nearly touches the floor',
        'Push back up to starting position',
        'Keep your core tight throughout the movement'
      ],
      sets: 3,
      reps: '8-12',
      thumbnail: 'https://images.unsplash.com/photo-1750698544932-c7471990f1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrb3V0JTIwZXhlcmNpc2UlMjBneW18ZW58MXx8fHwxNzYyNjEwNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '2',
      name: 'Squats',
      category: 'Legs',
      difficulty: 'Beginner',
      duration: 8,
      targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
      description: 'Essential lower body exercise for building leg strength and mobility.',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower down as if sitting back into a chair',
        'Keep knees behind toes and chest up',
        'Return to standing position'
      ],
      sets: 3,
      reps: '12-15',
      thumbnail: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYyNjA2NjA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '3',
      name: 'Deadlifts',
      category: 'Back',
      difficulty: 'Intermediate',
      duration: 10,
      targetMuscles: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps'],
      description: 'Compound movement that targets multiple muscle groups.',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Bend at hips and knees to grab the bar',
        'Keep back straight and chest up',
        'Drive through heels to stand up straight'
      ],
      sets: 3,
      reps: '6-8',
      thumbnail: 'https://images.unsplash.com/photo-1653927956711-f2222a45e040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHRsaWZ0aW5nJTIwZ3ltfGVufDF8fHx8MTc2MjU1MzYxOHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '4',
      name: 'Planks',
      category: 'Core',
      difficulty: 'Beginner',
      duration: 3,
      targetMuscles: ['Core', 'Shoulders', 'Glutes'],
      description: 'Isometric core exercise that builds stability and strength.',
      instructions: [
        'Start in push-up position',
        'Lower to forearms, keeping body straight',
        'Hold position with core engaged',
        'Breathe steadily throughout'
      ],
      sets: 3,
      reps: '30-60s',
      thumbnail: 'https://images.unsplash.com/photo-1750698544932-c7471990f1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrb3V0JTIwZXhlcmNpc2UlMjBneW18ZW58MXx8fHwxNzYyNjEwNTM3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '5',
      name: 'Pull-ups',
      category: 'Back',
      difficulty: 'Advanced',
      duration: 8,
      targetMuscles: ['Lats', 'Biceps', 'Rhomboids'],
      description: 'Upper body pulling exercise that builds back and arm strength.',
      instructions: [
        'Hang from bar with palms facing away',
        'Pull body up until chin clears the bar',
        'Lower with control to full arm extension',
        'Keep core engaged throughout'
      ],
      sets: 3,
      reps: '3-8',
      thumbnail: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzYyNjA2NjA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: '6',
      name: 'Shoulder Press',
      category: 'Shoulders',
      difficulty: 'Intermediate',
      duration: 6,
      targetMuscles: ['Deltoids', 'Triceps', 'Upper Chest'],
      description: 'Overhead pressing movement for shoulder development.',
      instructions: [
        'Stand with dumbbells at shoulder level',
        'Press weights overhead until arms are fully extended',
        'Lower with control back to starting position',
        'Keep core tight and avoid arching back'
      ],
      sets: 3,
      reps: '8-10',
      thumbnail: 'https://images.unsplash.com/photo-1653927956711-f2222a45e040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlnaHRsaWZ0aW5nJTIwZ3ltfGVufDF8fHx8MTc2MjU1MzYxOHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const categories = ['all', 'Chest', 'Back', 'Legs', 'Shoulders', 'Core'];

  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.targetMuscles.some(muscle => 
                           muscle.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const workoutTemplates = [
    {
      name: 'Upper Body Strength',
      duration: 45,
      exercises: ['Push-ups', 'Pull-ups', 'Shoulder Press'],
      description: 'Complete upper body workout focusing on strength building'
    },
    {
      name: 'Lower Body Power',
      duration: 40,
      exercises: ['Squats', 'Deadlifts'],
      description: 'Build powerful legs and glutes with compound movements'
    },
    {
      name: 'Core & Stability',
      duration: 20,
      exercises: ['Planks'],
      description: 'Quick core workout to build stability and strength'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500/20 text-green-400 border-green-500/20';
      case 'Intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      case 'Advanced': return 'bg-red-500/20 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl mb-2">Workout Plan</h2>
        <p className="text-muted-foreground">Discover and learn new exercises for your fitness journey</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search exercises..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 
                'bg-primary text-primary-foreground hover:bg-primary/90' : 
                'hover:bg-accent'
              }
            >
              {category === 'all' ? 'All' : category}
            </Button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="exercises" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="exercises">Exercise Library</TabsTrigger>
          <TabsTrigger value="workouts">Workout Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="exercises">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExercises.map((exercise) => (
              <Card key={exercise.id} className="overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                {/* Video Thumbnail with Play Overlay */}
                {exercise.thumbnail && (
                  <div className="relative h-48 overflow-hidden group">
                    <ImageWithFallback
                      src={exercise.thumbnail}
                      alt={exercise.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:bg-primary transition-colors shadow-lg shadow-primary/30">
                        <PlayCircle className="w-10 h-10 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge className={getDifficultyColor(exercise.difficulty)}>
                        {exercise.difficulty}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{exercise.duration} min</span>
                    </div>
                  </div>
                )}
                
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h4 className="text-lg mb-1">{exercise.name}</h4>
                    <p className="text-sm text-muted-foreground">{exercise.category}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="w-4 h-4 text-primary" />
                    <span>{exercise.sets} sets × {exercise.reps}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {exercise.targetMuscles.slice(0, 3).map((muscle) => (
                      <Badge key={muscle} variant="secondary" className="text-xs">
                        {muscle}
                      </Badge>
                    ))}
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full mt-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20">
                        <Play className="w-4 h-4 mr-2" />
                        View Instructions
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          {exercise.name}
                          <Badge className={getDifficultyColor(exercise.difficulty)}>
                            {exercise.difficulty}
                          </Badge>
                        </DialogTitle>
                        <DialogDescription>
                          Detailed instructions and form cues for {exercise.name}.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <p>{exercise.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            <span>{exercise.duration} minutes</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-primary" />
                            <span>{exercise.sets} sets × {exercise.reps}</span>
                          </div>
                        </div>

                        <div>
                          <h4 className="mb-2">Target Muscles:</h4>
                          <div className="flex flex-wrap gap-1">
                            {exercise.targetMuscles.map((muscle) => (
                              <Badge key={muscle} variant="secondary">
                                {muscle}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="mb-2">Instructions:</h4>
                          <ol className="space-y-2">
                            {exercise.instructions.map((instruction, index) => (
                              <li key={index} className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                                  {index + 1}
                                </span>
                                <span>{instruction}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="workouts">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workoutTemplates.map((template, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{template.name}</CardTitle>
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{template.duration} minutes</span>
                    </div>
                    
                    <div>
                      <p className="text-sm mb-2">Exercises:</p>
                      <div className="space-y-1">
                        {template.exercises.map((exerciseName) => (
                          <div key={exerciseName} className="text-sm bg-muted/30 rounded px-2 py-1">
                            {exerciseName}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
                    <Play className="w-4 h-4 mr-2" />
                    Start Workout
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}