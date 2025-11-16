import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from './kv_store.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Initialize demo user on startup
async function initializeDemoUser() {
  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email: 'test@oisa.com',
      password: 'password123',
      user_metadata: { name: 'Demo User' },
      email_confirm: true
    });

    if (data?.user && !error) {
      // Initialize demo user data
      await kv.set(`user:${data.user.id}:profile`, {
        name: 'Demo User',
        email: 'test@oisa.com',
        goals: {
          targetWeight: 170,
          dailyCalories: 2000,
          dailyProtein: 120
        },
        createdAt: new Date().toISOString()
      });

      // Add some sample weight entries
      const today = new Date();
      for (let i = 0; i < 6; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - (i * 7));
        const weight = 175 - i * 0.5;
        
        await kv.set(`user:${data.user.id}:weight:${date.toISOString().split('T')[0]}`, {
          weight,
          date: date.toISOString().split('T')[0],
          createdAt: new Date().toISOString()
        });
      }

      console.log('Demo user initialized successfully');
    }
  } catch (error) {
    // User might already exist, which is fine
    console.log('Demo user initialization (user may already exist):', error.message);
  }
}

// Initialize demo user (but don't wait for it)
initializeDemoUser();

// Auth routes
app.post('/make-server-e752a019/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Initialize user data
    await kv.set(`user:${data.user.id}:profile`, {
      name,
      email,
      goals: {
        targetWeight: null,
        dailyCalories: 2000,
        dailyProtein: 120
      },
      createdAt: new Date().toISOString()
    });

    return c.json({ user: data.user });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Failed to create user' }, 500);
  }
});

// Diet tracking routes
app.post('/make-server-e752a019/meals', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { date, mealType, foods } = await c.req.json();
    const mealKey = `user:${user.id}:meals:${date}:${mealType}`;
    
    await kv.set(mealKey, {
      foods,
      updatedAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log('Error saving meal:', error);
    return c.json({ error: 'Failed to save meal' }, 500);
  }
});

app.get('/make-server-e752a019/meals/:date', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const date = c.req.param('date');
    const mealTypes = ['breakfast', 'lunch', 'dinner', 'snacks'];
    const meals: any = {};

    for (const mealType of mealTypes) {
      const mealKey = `user:${user.id}:meals:${date}:${mealType}`;
      const mealData = await kv.get(mealKey);
      meals[mealType] = mealData?.foods || [];
    }

    return c.json({ meals });
  } catch (error) {
    console.log('Error fetching meals:', error);
    return c.json({ error: 'Failed to fetch meals' }, 500);
  }
});

// Progress tracking routes
app.post('/make-server-e752a019/weight', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { weight, date } = await c.req.json();
    const weightKey = `user:${user.id}:weight:${date}`;
    
    await kv.set(weightKey, {
      weight,
      date,
      createdAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log('Error saving weight:', error);
    return c.json({ error: 'Failed to save weight' }, 500);
  }
});

app.get('/make-server-e752a019/weight', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const weightEntries = await kv.getByPrefix(`user:${user.id}:weight:`);
    const sortedEntries = weightEntries
      .map(entry => ({ date: entry.date, weight: entry.weight }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return c.json({ weightEntries: sortedEntries });
  } catch (error) {
    console.log('Error fetching weight entries:', error);
    return c.json({ error: 'Failed to fetch weight entries' }, 500);
  }
});

// Workout tracking routes
app.post('/make-server-e752a019/workouts', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { date, exercises, duration, caloriesBurned } = await c.req.json();
    const workoutKey = `user:${user.id}:workouts:${date}`;
    
    await kv.set(workoutKey, {
      exercises,
      duration,
      caloriesBurned,
      date,
      createdAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log('Error saving workout:', error);
    return c.json({ error: 'Failed to save workout' }, 500);
  }
});

app.get('/make-server-e752a019/workouts', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const workouts = await kv.getByPrefix(`user:${user.id}:workouts:`);
    const sortedWorkouts = workouts
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 30); // Get last 30 workouts

    return c.json({ workouts: sortedWorkouts });
  } catch (error) {
    console.log('Error fetching workouts:', error);
    return c.json({ error: 'Failed to fetch workouts' }, 500);
  }
});

// User profile routes
app.get('/make-server-e752a019/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kv.get(`user:${user.id}:profile`);
    return c.json({ profile: profile || {} });
  } catch (error) {
    console.log('Error fetching profile:', error);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

app.put('/make-server-e752a019/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const updates = await c.req.json();
    const currentProfile = await kv.get(`user:${user.id}:profile`) || {};
    
    const updatedProfile = {
      ...currentProfile,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    await kv.set(`user:${user.id}:profile`, updatedProfile);
    return c.json({ profile: updatedProfile });
  } catch (error) {
    console.log('Error updating profile:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

serve(app.fetch);