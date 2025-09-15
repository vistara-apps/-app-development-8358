import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Shield, TrendingUp, AlertTriangle, CheckCircle, Play } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Tabs from './ui/Tabs';

export default function EducationCenter({ setCurrentView }) {
  const [selectedCategory, setSelectedCategory] = useState('basics');
  const [completedModules, setCompletedModules] = useState(new Set(['intro']));
  const [selectedModule, setSelectedModule] = useState(null);

  const categories = [
    { id: 'basics', name: 'DeFi Basics', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'security', name: 'Security', icon: <Shield className="w-4 h-4" /> },
    { id: 'advanced', name: 'Advanced', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'risks', name: 'Risk Management', icon: <AlertTriangle className="w-4 h-4" /> }
  ];

  const modules = {
    basics: [
      {
        id: 'intro',
        title: 'Introduction to DeFi',
        duration: '5 min',
        description: 'Learn the fundamentals of decentralized finance',
        difficulty: 'Beginner',
        content: {
          sections: [
            {
              title: 'What is DeFi?',
              content: 'Decentralized Finance (DeFi) refers to financial services built on blockchain technology that operate without traditional intermediaries like banks.'
            },
            {
              title: 'Key Benefits',
              content: 'DeFi offers 24/7 access, global reach, transparency, and the ability to earn higher yields on your assets.'
            },
            {
              title: 'Getting Started',
              content: 'To participate in DeFi, you need a crypto wallet, some cryptocurrency, and knowledge of the risks involved.'
            }
          ],
          quiz: [
            {
              question: 'What does DeFi stand for?',
              options: ['Digital Finance', 'Decentralized Finance', 'Distributed Finance'],
              correct: 1
            }
          ]
        }
      },
      {
        id: 'wallets',
        title: 'Understanding Crypto Wallets',
        duration: '8 min',
        description: 'Learn about different types of wallets and how to keep them secure',
        difficulty: 'Beginner',
        content: {
          sections: [
            {
              title: 'Types of Wallets',
              content: 'Hot wallets (online) are convenient for daily use, while cold wallets (offline) provide maximum security for long-term storage.'
            }
          ]
        }
      }
    ],
    security: [
      {
        id: 'phishing',
        title: 'Avoiding Phishing Attacks',
        duration: '6 min',
        description: 'Learn to identify and avoid common phishing attempts',
        difficulty: 'Beginner',
        content: {
          sections: [
            {
              title: 'Common Phishing Tactics',
              content: 'Scammers often create fake websites, send suspicious emails, or use social engineering to steal your private keys.'
            }
          ]
        }
      },
      {
        id: 'private-keys',
        title: 'Private Key Management',
        duration: '10 min',
        description: 'Best practices for securing your private keys and seed phrases',
        difficulty: 'Intermediate',
        content: {
          sections: [
            {
              title: 'Never Share Your Keys',
              content: 'Your private keys and seed phrase should never be shared with anyone or stored digitally unencrypted.'
            }
          ]
        }
      }
    ],
    advanced: [
      {
        id: 'yield-farming',
        title: 'Yield Farming Strategies',
        duration: '15 min',
        description: 'Advanced techniques for maximizing DeFi yields',
        difficulty: 'Advanced',
        content: {
          sections: [
            {
              title: 'Understanding APY vs APR',
              content: 'APY includes compound interest while APR does not. Always check which metric is being used.'
            }
          ]
        }
      }
    ],
    risks: [
      {
        id: 'impermanent-loss',
        title: 'Understanding Impermanent Loss',
        duration: '12 min',
        description: 'Learn about the risks of providing liquidity to AMMs',
        difficulty: 'Intermediate',
        content: {
          sections: [
            {
              title: 'What is Impermanent Loss?',
              content: 'Impermanent loss occurs when the price ratio of tokens in a liquidity pool changes compared to when you deposited them.'
            }
          ]
        }
      }
    ]
  };

  const handleModuleSelect = (module) => {
    setSelectedModule(module);
  };

  const handleModuleComplete = (moduleId) => {
    setCompletedModules(prev => new Set([...prev, moduleId]));
    setSelectedModule(null);
  };

  if (selectedModule) {
    return (
      <ModuleViewer
        module={selectedModule}
        onBack={() => setSelectedModule(null)}
        onComplete={() => handleModuleComplete(selectedModule.id)}
        isCompleted={completedModules.has(selectedModule.id)}
      />
    );
  }

  const currentModules = modules[selectedCategory] || [];
  const categoryProgress = Math.round((completedModules.size / Object.values(modules).flat().length) * 100);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => setCurrentView('dashboard')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">Education Center</h1>
          <p className="text-textSecondary">Learn DeFi fundamentals and best practices</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-textSecondary">Overall Progress</p>
          <p className="text-2xl font-bold text-accent">{categoryProgress}%</p>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
            moduleCount={modules[category.id]?.length || 0}
            completedCount={modules[category.id]?.filter(m => completedModules.has(m.id)).length || 0}
          />
        ))}
      </div>

      {/* Modules Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold capitalize">{selectedCategory} Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentModules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              isCompleted={completedModules.has(module.id)}
              onClick={() => handleModuleSelect(module)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ category, isSelected, onClick, moduleCount, completedCount }) {
  const progress = moduleCount > 0 ? Math.round((completedCount / moduleCount) * 100) : 0;
  
  return (
    <Card
      className={`p-4 cursor-pointer transition-all duration-250 ${
        isSelected ? 'ring-2 ring-primary shadow-card' : 'hover:shadow-card'
      }`}
      onClick={onClick}
    >
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
            {category.icon}
          </div>
          <h3 className="font-semibold">{category.name}</h3>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-textSecondary">{completedCount}/{moduleCount} modules</span>
            <span className="text-accent font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-250"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ModuleCard({ module, isCompleted, onClick }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'Advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <Card className="p-4 cursor-pointer hover:shadow-card transition-all duration-250 group" onClick={onClick}>
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold group-hover:text-primary transition-colors">{module.title}</h3>
          {isCompleted && (
            <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
          )}
        </div>
        
        <p className="text-sm text-textSecondary">{module.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(module.difficulty)}`}>
              {module.difficulty}
            </span>
            <span className="text-sm text-textSecondary">{module.duration}</span>
          </div>
          <Button variant="outline" size="sm">
            <Play className="w-3 h-3 mr-1" />
            {isCompleted ? 'Review' : 'Start'}
          </Button>
        </div>
      </div>
    </Card>
  );
}

function ModuleViewer({ module, onBack, onComplete, isCompleted }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const sections = module.content?.sections || [];
  const quiz = module.content?.quiz?.[0];

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else if (quiz && !showQuiz) {
      setShowQuiz(true);
    } else {
      onComplete();
    }
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === quiz.correct) {
      setQuizCompleted(true);
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{module.title}</h1>
          <p className="text-textSecondary">{module.description}</p>
        </div>
        {isCompleted && (
          <div className="flex items-center space-x-2 text-accent">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">Completed</span>
          </div>
        )}
      </div>

      <Card className="p-8">
        {!showQuiz ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{sections[currentSection]?.title}</h2>
              <span className="text-sm text-textSecondary">
                {currentSection + 1} of {sections.length}
              </span>
            </div>
            
            <div className="prose max-w-none">
              <p className="text-textSecondary leading-relaxed">
                {sections[currentSection]?.content}
              </p>
            </div>
            
            <div className="flex justify-between items-center pt-6">
              <Button
                variant="outline"
                onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                disabled={currentSection === 0}
              >
                Previous
              </Button>
              <Button onClick={handleNext}>
                {currentSection === sections.length - 1 && quiz ? 'Take Quiz' : 
                 currentSection === sections.length - 1 ? 'Complete' : 'Next'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Knowledge Check</h2>
            
            {!quizCompleted ? (
              <div className="space-y-4">
                <p className="text-textSecondary">{quiz.question}</p>
                <div className="space-y-2">
                  {quiz.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedAnswer(index)}
                      className={`w-full p-3 text-left rounded-lg border transition-colors ${
                        selectedAnswer === index
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:bg-surface'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <div className="flex justify-center pt-4">
                  <Button
                    onClick={handleQuizSubmit}
                    disabled={selectedAnswer === null}
                  >
                    Submit Answer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-accent mx-auto" />
                <h3 className="text-xl font-semibold text-accent">Correct!</h3>
                <p className="text-textSecondary">Module completed successfully.</p>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}