import React, { useState } from 'react';
import { CheckCircle, ArrowRight, Wallet, Shield, BookOpen, Gift } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

export default function OnboardingFlow({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to GHO Navigator',
      icon: <Gift className="w-8 h-8" />,
      content: <WelcomeStep />
    },
    {
      id: 'wallet',
      title: 'Secure Your Wallet',
      icon: <Wallet className="w-8 h-8" />,
      content: <WalletSecurityStep />
    },
    {
      id: 'education',
      title: 'DeFi Safety Basics',
      icon: <Shield className="w-8 h-8" />,
      content: <SafetyEducationStep />
    },
    {
      id: 'tutorial',
      title: 'How to Use GHO Navigator',
      icon: <BookOpen className="w-8 h-8" />,
      content: <TutorialStep />
    }
  ];

  const handleNext = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const progress = ((completedSteps.size) / steps.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold">Getting Started</h1>
        <ProgressBar progress={progress} />
        <p className="text-textSecondary">Step {currentStep + 1} of {steps.length}</p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-4 bg-primary/10 rounded-full text-primary">
              {steps[currentStep].icon}
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold">{steps[currentStep].title}</h2>
          
          {steps[currentStep].content}
          
          <div className="flex justify-center pt-4">
            <Button onClick={handleNext} className="flex items-center space-x-2">
              <span>{currentStep === steps.length - 1 ? 'Complete Setup' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function WelcomeStep() {
  return (
    <div className="space-y-4">
      <p className="text-textSecondary">
        Welcome to the future of DeFi! GHO Navigator will guide you through creating a secure wallet, 
        learning about DeFi safety, and discovering amazing ways to spend GHO with rewards.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        <div className="space-y-2">
          <h4 className="font-semibold flex items-center">
            <CheckCircle className="w-4 h-4 text-accent mr-2" />
            Guided Setup
          </h4>
          <p className="text-sm text-textSecondary">Step-by-step wallet creation and security</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold flex items-center">
            <CheckCircle className="w-4 h-4 text-accent mr-2" />
            Earn Rewards
          </h4>
          <p className="text-sm text-textSecondary">Cashback on purchases and staking rewards</p>
        </div>
      </div>
    </div>
  );
}

function WalletSecurityStep() {
  return (
    <div className="space-y-4">
      <p className="text-textSecondary">
        Your wallet is already connected! Let's make sure you understand the key security practices 
        to keep your assets safe.
      </p>
      <div className="bg-accent/10 rounded-lg p-4 space-y-3">
        <h4 className="font-semibold text-accent">Essential Security Tips:</h4>
        <ul className="space-y-2 text-sm text-left">
          <li className="flex items-start">
            <CheckCircle className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
            Never share your seed phrase with anyone
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
            Always verify transaction details before signing
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
            Use hardware wallets for large amounts
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
            Be cautious of phishing websites and emails
          </li>
        </ul>
      </div>
    </div>
  );
}

function SafetyEducationStep() {
  return (
    <div className="space-y-4">
      <p className="text-textSecondary">
        DeFi offers amazing opportunities, but it's important to understand the risks. 
        Here are the key concepts every DeFi user should know.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        <div className="bg-primary/5 rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Smart Contract Risk</h4>
          <p className="text-sm text-textSecondary">
            Smart contracts can have bugs. Only use audited protocols with good reputations.
          </p>
        </div>
        <div className="bg-primary/5 rounded-lg p-4">
          <h4 className="font-semibold text-primary mb-2">Impermanent Loss</h4>
          <p className="text-sm text-textSecondary">
            When providing liquidity, token price changes can affect your returns.
          </p>
        </div>
      </div>
    </div>
  );
}

function TutorialStep() {
  return (
    <div className="space-y-4">
      <p className="text-textSecondary">
        You're all set! Here's how to make the most of GHO Navigator:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        <div className="space-y-2">
          <h4 className="font-semibold">🛍️ Browse Merchants</h4>
          <p className="text-sm text-textSecondary">
            Discover stores that accept GHO and earn cashback on every purchase
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold">💰 Stake for Rewards</h4>
          <p className="text-sm text-textSecondary">
            Stake your GHO to earn additional rewards and unlock premium features
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold">📚 Keep Learning</h4>
          <p className="text-sm text-textSecondary">
            Access educational content to stay updated on DeFi best practices
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold">📊 Track Progress</h4>
          <p className="text-sm text-textSecondary">
            Monitor your transactions, rewards, and staking returns in the dashboard
          </p>
        </div>
      </div>
    </div>
  );
}