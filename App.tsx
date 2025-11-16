import { useState, useEffect } from 'react';
import { Header } from './components/header';
import { Navigation } from './components/navigation';
import { Dashboard } from './components/dashboard';
import { DietTracker } from './components/diet-tracker';
import { ProgressTracker } from './components/progress-tracker';
import { Exercises } from './components/exercises';
import { Auth } from './components/auth';
import { Onboarding } from './components/onboarding';
import { supabase } from './utils/supabase/client';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string>('');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('oisa_onboarding_completed') === 'true';
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) {
          setUser(session.user);
          setAccessToken(session.access_token);
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.access_token) {
          setUser(session.user);
          setAccessToken(session.access_token);
        } else {
          setUser(null);
          setAccessToken('');
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSuccess = (userData: any, token: string) => {
    setUser(userData);
    setAccessToken(token);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setAccessToken('');
    setCurrentPage('dashboard');
  };

  const handleOnboardingComplete = (onboardingData: any) => {
    console.log('Onboarding data:', onboardingData);
    localStorage.setItem('oisa_onboarding_completed', 'true');
    localStorage.setItem('oisa_onboarding_data', JSON.stringify(onboardingData));
    setHasCompletedOnboarding(true);
  };

  const handleResetOnboarding = () => {
    localStorage.removeItem('oisa_onboarding_completed');
    localStorage.removeItem('oisa_onboarding_data');
    setHasCompletedOnboarding(false);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'diet':
        return <DietTracker accessToken={accessToken} />;
      case 'progress':
        return <ProgressTracker accessToken={accessToken} />;
      case 'exercises':
        return <Exercises />;
      default:
        return <Dashboard />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  if (!hasCompletedOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header user={user} onSignOut={handleSignOut} onResetOnboarding={handleResetOnboarding} />
      <div className="flex">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="flex-1">
          {renderCurrentPage()}
        </main>
      </div>
    </div>
  );
}