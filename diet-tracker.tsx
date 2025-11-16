import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Search, Trash2, Flame, Utensils } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  quantity: number;
}

interface DietTrackerProps {
  accessToken: string;
}

export function DietTracker({ accessToken }: DietTrackerProps) {
  const [meals, setMeals] = useState<{ [key: string]: FoodItem[] }>({
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: []
  });
  const [isLoading, setIsLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMeal, setSelectedMeal] = useState<string>('');
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);

  // Load meals for current date
  useEffect(() => {
    loadMeals();
  }, [currentDate]);

  const loadMeals = async () => {
    try {
      setIsLoading(true);
      const response = await api.getMeals(currentDate, accessToken);
      setMeals(response.meals);
    } catch (error) {
      console.error('Error loading meals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveMealToBackend = async (mealType: string, foods: FoodItem[]) => {
    try {
      await api.saveMeal(currentDate, mealType, foods, accessToken);
    } catch (error) {
      console.error('Error saving meal:', error);
    }
  };

  // Mock food database with images and nutrition tags
  const foodDatabase = [
    { 
      name: 'Grilled Chicken Bowl', 
      calories: 350, 
      protein: 31, 
      carbs: 22, 
      fat: 8,
      tag: 'High Protein',
      image: 'https://images.unsplash.com/photo-1685079230208-dcced9f55eab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMGJvd2x8ZW58MXx8fHwxNzYyNjEwNTM2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Fresh Garden Salad', 
      calories: 180, 
      protein: 8, 
      carbs: 15, 
      fat: 9,
      tag: 'Low Carb',
      image: 'https://images.unsplash.com/photo-1734989175071-fedc119fb52e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwc2FsYWQlMjBtZWFsfGVufDF8fHx8MTc2MjYxMDUzNnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Protein Oatmeal Bowl', 
      calories: 320, 
      protein: 18, 
      carbs: 42, 
      fat: 8,
      tag: 'High Fiber',
      image: 'https://images.unsplash.com/photo-1502747220144-846486e80891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwYnJlYWtmYXN0JTIwb2F0bWVhbHxlbnwxfHx8fDE3NjI2MTA1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      name: 'Greek Yogurt Parfait', 
      calories: 280, 
      protein: 20, 
      carbs: 35, 
      fat: 6,
      tag: 'High Protein',
      image: 'https://images.unsplash.com/photo-1618798513386-fedeb5c30d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHlvZ3VydCUyMGJlcnJpZXN8ZW58MXx8fHwxNzYyNTM4MjgzfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, tag: 'High Protein' },
    { name: 'Brown Rice', calories: 112, protein: 2.6, carbs: 22, fat: 0.9, tag: 'Complex Carbs' },
    { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, tag: 'Low Cal' },
    { name: 'Salmon', calories: 208, protein: 22, carbs: 0, fat: 12, tag: 'Omega-3' }
  ];

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addFoodToMeal = async (food: any, mealType: string) => {
    const newFood: FoodItem = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      quantity: 1
    };

    const updatedMeals = [...meals[mealType], newFood];
    setMeals(prev => ({
      ...prev,
      [mealType]: updatedMeals
    }));
    await saveMealToBackend(mealType, updatedMeals);
    setSearchTerm('');
  };

  const removeFoodFromMeal = async (foodId: string, mealType: string) => {
    const updatedMeals = meals[mealType].filter(food => food.id !== foodId);
    setMeals(prev => ({
      ...prev,
      [mealType]: updatedMeals
    }));
    await saveMealToBackend(mealType, updatedMeals);
  };

  const updateQuantity = async (foodId: string, mealType: string, newQuantity: number) => {
    const updatedMeals = meals[mealType].map(food =>
      food.id === foodId ? { ...food, quantity: newQuantity } : food
    );
    setMeals(prev => ({
      ...prev,
      [mealType]: updatedMeals
    }));
    await saveMealToBackend(mealType, updatedMeals);
  };

  const calculateMealTotals = (mealItems: FoodItem[]) => {
    return mealItems.reduce(
      (totals, item) => ({
        calories: totals.calories + (item.calories * item.quantity),
        protein: totals.protein + (item.protein * item.quantity),
        carbs: totals.carbs + (item.carbs * item.quantity),
        fat: totals.fat + (item.fat * item.quantity)
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  const dailyTotals = Object.values(meals).flat().reduce(
    (totals, item) => ({
      calories: totals.calories + (item.calories * item.quantity),
      protein: totals.protein + (item.protein * item.quantity),
      carbs: totals.carbs + (item.carbs * item.quantity),
      fat: totals.fat + (item.fat * item.quantity)
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast' },
    { key: 'lunch', label: 'Lunch' },
    { key: 'dinner', label: 'Dinner' },
    { key: 'snacks', label: 'Snacks' }
  ];

  // Featured meals section
  const featuredMeals = foodDatabase.filter(food => food.image);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl mb-2">Diet Tracker</h2>
          <p className="text-muted-foreground">Track your daily nutrition intake</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20">
              <Plus className="w-4 h-4 mr-2" />
              Add Meal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Meal</DialogTitle>
              <DialogDescription>
                Create a custom meal entry with nutrition details
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="meal-name">Meal Name</Label>
                <Input
                  id="meal-name"
                  placeholder="Enter meal name"
                  className="bg-input-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="calories">Calories</Label>
                <Input
                  id="calories"
                  type="number"
                  placeholder="Enter calories"
                  className="bg-input-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meal-image">Upload Image (Optional)</Label>
                <Input
                  id="meal-image"
                  type="file"
                  accept="image/*"
                  className="bg-input-background border-border cursor-pointer"
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20">
                Confirm
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-gradient-to-r from-primary/20 to-primary/10 border-primary/20">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl text-primary mb-1">{Math.round(dailyTotals.calories)}</div>
              <div className="text-sm text-muted-foreground">Calories</div>
            </div>
            <div>
              <div className="text-3xl text-primary mb-1">{Math.round(dailyTotals.protein)}g</div>
              <div className="text-sm text-muted-foreground">Protein</div>
            </div>
            <div>
              <div className="text-3xl text-primary mb-1">{Math.round(dailyTotals.carbs)}g</div>
              <div className="text-sm text-muted-foreground">Carbs</div>
            </div>
            <div>
              <div className="text-3xl text-primary mb-1">{Math.round(dailyTotals.fat)}g</div>
              <div className="text-sm text-muted-foreground">Fat</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Featured Meals Section */}
      <div>
        <h3 className="text-2xl mb-4">Featured Meals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMeals.map((meal, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 bg-card border-border">
              <div className="relative h-40 overflow-hidden">
                <ImageWithFallback
                  src={meal.image || ''}
                  alt={meal.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary text-primary-foreground border-none shadow-lg">
                    {meal.tag}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-2">
                <h4 className="text-lg">{meal.name}</h4>
                <div className="flex items-center gap-2 text-primary">
                  <Flame className="w-4 h-4" />
                  <span className="text-xl">{meal.calories} cal</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                  <div className="text-center">
                    <div className="text-foreground">{meal.protein}g</div>
                    <div>Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-foreground">{meal.carbs}g</div>
                    <div>Carbs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-foreground">{meal.fat}g</div>
                    <div>Fat</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Daily Meal Tracking */}
      <div>
        <h3 className="text-2xl mb-4">Today's Meals</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mealTypes.map(({ key, label }) => {
          const mealTotals = calculateMealTotals(meals[key]);
          
          return (
            <Card key={key}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{label}</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      size="sm" 
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => setSelectedMeal(key)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Food
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Food to {label}</DialogTitle>
                      <DialogDescription>
                        Search for food items to add to your {label.toLowerCase()} meal.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search for food..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <div className="max-h-64 overflow-y-auto space-y-2">
                        {filteredFoods.map((food, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg cursor-pointer"
                            onClick={async () => await addFoodToMeal(food, selectedMeal)}
                          >
                            <div>
                              <div>{food.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {food.calories} cal, {food.protein}g protein
                              </div>
                            </div>
                            <Plus className="w-4 h-4 text-primary" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {meals[key].map((food) => (
                    <div key={food.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <div>{food.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {Math.round(food.calories * food.quantity)} cal
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={food.quantity}
                          onChange={async (e) => await updateQuantity(food.id, key, parseFloat(e.target.value) || 1)}
                          className="w-16 h-8"
                          min="0.1"
                          step="0.1"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={async () => await removeFoodFromMeal(food.id, key)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {meals[key].length > 0 && (
                    <div className="pt-3 border-t border-border">
                      <div className="grid grid-cols-4 gap-2 text-sm">
                        <div className="text-center">
                          <div className="text-primary">{Math.round(mealTotals.calories)}</div>
                          <div className="text-muted-foreground">cal</div>
                        </div>
                        <div className="text-center">
                          <div className="text-primary">{Math.round(mealTotals.protein)}g</div>
                          <div className="text-muted-foreground">protein</div>
                        </div>
                        <div className="text-center">
                          <div className="text-primary">{Math.round(mealTotals.carbs)}g</div>
                          <div className="text-muted-foreground">carbs</div>
                        </div>
                        <div className="text-center">
                          <div className="text-primary">{Math.round(mealTotals.fat)}g</div>
                          <div className="text-muted-foreground">fat</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        </div>
      </div>
    </div>
  );
}