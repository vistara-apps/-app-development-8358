import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';
import MerchantMarketplace from './components/MerchantMarketplace';
import EducationCenter from './components/EducationCenter';
import RewardsStaking from './components/RewardsStaking';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('dashboard');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  // Show onboarding for new users
  if (isConnected && !hasCompletedOnboarding) {
    return (
      <AppShell>
        <OnboardingFlow onComplete={() => setHasCompletedOnboarding(true)} />
      </AppShell>
    );
  }

  return (
    <AppShell>
      {!isConnected ? (
        <LandingPage />
      ) : (
        <>
          {currentView === 'dashboard' && <Dashboard setCurrentView={setCurrentView} />}
          {currentView === 'marketplace' && <MerchantMarketplace setCurrentView={setCurrentView} />}
          {currentView === 'education' && <EducationCenter setCurrentView={setCurrentView} />}
          {currentView === 'rewards' && <RewardsStaking setCurrentView={setCurrentView} />}
        </>
      )}
    </AppShell>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-bg to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            GHO Navigator
          </h1>
          <p className="text-xl md:text-2xl text-textSecondary max-w-2xl mx-auto">
            Your guided portal to DeFi and seamless GHO spending
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-12">
          <FeatureCard 
            icon="🏦"
            title="Guided Wallet Setup"
            description="Step-by-step wallet creation and fiat on-ramp"
          />
          <FeatureCard 
            icon="🎓"
            title="DeFi Education"
            description="Learn risks and best practices safely"
          />
          <FeatureCard 
            icon="🛍️"
            title="Merchant Network"
            description="Spend GHO at partnered merchants"
          />
          <FeatureCard 
            icon="💰"
            title="Rewards & Staking"
            description="Earn cashback and staking rewards"
          />
        </div>

        <div className="bg-surface/80 backdrop-blur-sm rounded-xl p-8 shadow-card max-w-md mx-auto animate-glow">
          <h3 className="text-lg font-semibold mb-4">Connect Your Wallet to Begin</h3>
          <ConnectButton />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-surface/60 backdrop-blur-sm rounded-lg p-6 shadow-card hover:shadow-modal transition-all duration-250 hover:scale-105">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-textPrimary mb-2">{title}</h3>
      <p className="text-sm text-textSecondary">{description}</p>
    </div>
  );
}

export default App;