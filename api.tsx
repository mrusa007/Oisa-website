import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e752a019`;

class ApiClient {
  private getHeaders(accessToken?: string) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    } else {
      headers['Authorization'] = `Bearer ${publicAnonKey}`;
    }

    return headers;
  }

  async request(endpoint: string, options: RequestInit = {}, accessToken?: string) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(accessToken),
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Auth methods
  async signup(email: string, password: string, name: string) {
    return this.request('/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  }

  // Meal methods
  async saveMeal(date: string, mealType: string, foods: any[], accessToken: string) {
    return this.request('/meals', {
      method: 'POST',
      body: JSON.stringify({ date, mealType, foods }),
    }, accessToken);
  }

  async getMeals(date: string, accessToken: string) {
    return this.request(`/meals/${date}`, {}, accessToken);
  }

  // Weight methods
  async saveWeight(weight: number, date: string, accessToken: string) {
    return this.request('/weight', {
      method: 'POST',
      body: JSON.stringify({ weight, date }),
    }, accessToken);
  }

  async getWeightEntries(accessToken: string) {
    return this.request('/weight', {}, accessToken);
  }

  // Workout methods
  async saveWorkout(date: string, exercises: string[], duration: number, caloriesBurned: number, accessToken: string) {
    return this.request('/workouts', {
      method: 'POST',
      body: JSON.stringify({ date, exercises, duration, caloriesBurned }),
    }, accessToken);
  }

  async getWorkouts(accessToken: string) {
    return this.request('/workouts', {}, accessToken);
  }

  // Profile methods
  async getProfile(accessToken: string) {
    return this.request('/profile', {}, accessToken);
  }

  async updateProfile(updates: any, accessToken: string) {
    return this.request('/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    }, accessToken);
  }
}

export const api = new ApiClient();