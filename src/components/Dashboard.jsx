import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Wallet, ShoppingBag, BookOpen, Gift } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Tabs from './ui/Tabs';

export default function Dashboard({ setCurrentView }) {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const stats = {
    ghoBalance: 1247.83,
    totalSpent: 892.45,
    rewardsEarned: 23.67,
    stakedAmount: 500.00
  };

  const recentTransactions = [
    { id: 1, merchant: 'Coffee Shop', amount: -5.50, reward: 0.11, date: '2024-01-15', type: 'spend' },
    { id: 2, merchant: 'Staking Reward', amount: 2.35, reward: 0, date: '2024-01-14', type: 'reward' },
    { id: 3, merchant: 'Tech Store', amount: -89.99, reward: 1.80, date: '2024-01-13', type: 'spend' },
    { id: 4, merchant: 'Restaurant', amount: -32.50, reward: 0.65, date: '2024-01-12', type: 'spend' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-textSecondary">Welcome back! Here's your GHO activity overview.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => setCurrentView('marketplace')}>
            <ShoppingBag className="w-4 h-4 mr-2" />
            Browse Merchants
          </Button>
          <Button onClick={() => setCurrentView('rewards')}>
            <Gift className="w-4 h-4 mr-2" />
            Stake GHO
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="GHO Balance"
          value={`${stats.ghoBalance.toFixed(2)}`}
          icon={<Wallet className="w-5 h-5" />}
          trend="+5.2%"
          trendUp={true}
        />
        <StatsCard
          title="Total Spent"
          value={`${stats.totalSpent.toFixed(2)}`}
          icon={<ArrowUpRight className="w-5 h-5" />}
          trend="+12.3%"
          trendUp={true}
        />
        <StatsCard
          title="Rewards Earned"
          value={`${stats.rewardsEarned.toFixed(2)}`}
          icon={<Gift className="w-5 h-5" />}
          trend="+8.1%"
          trendUp={true}
        />
        <StatsCard
          title="Staked GHO"
          value={`${stats.stakedAmount.toFixed(2)}`}
          icon={<TrendingUp className="w-5 h-5" />}
          trend="4.2% APY"
          trendUp={true}
        />
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionButton
            icon={<ShoppingBag className="w-5 h-5" />}
            title="Browse Merchants"
            description="Find stores that accept GHO"
            onClick={() => setCurrentView('marketplace')}
          />
          <ActionButton
            icon={<TrendingUp className="w-5 h-5" />}
            title="Stake GHO"
            description="Earn rewards on your holdings"
            onClick={() => setCurrentView('rewards')}
          />
          <ActionButton
            icon={<BookOpen className="w-5 h-5" />}
            title="Learn DeFi"
            description="Expand your knowledge"
            onClick={() => setCurrentView('education')}
          />
          <ActionButton
            icon={<Gift className="w-5 h-5" />}
            title="View Rewards"
            description="Track your earnings"
            onClick={() => setCurrentView('rewards')}
          />
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <Tabs
            options={[
              { value: 'week', label: 'This Week' },
              { value: 'month', label: 'This Month' },
              { value: 'all', label: 'All Time' }
            ]}
            value={selectedPeriod}
            onChange={setSelectedPeriod}
          />
        </div>
        
        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      </Card>
    </div>
  );
}

function StatsCard({ title, value, icon, trend, trendUp }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-textSecondary">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p className={`text-sm ${trendUp ? 'text-accent' : 'text-red-500'}`}>
            {trend}
          </p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          {icon}
        </div>
      </div>
    </Card>
  );
}

function ActionButton({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-4 bg-surface border border-border rounded-lg hover:shadow-card transition-all duration-250 text-left group"
    >
      <div className="flex items-center space-x-3 mb-2">
        <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
        </div>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className="text-sm text-textSecondary">{description}</p>
    </button>
  );
}

function TransactionItem({ transaction }) {
  const isSpend = transaction.type === 'spend';
  
  return (
    <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-lg">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-full ${isSpend ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
          {isSpend ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
        </div>
        <div>
          <p className="font-medium">{transaction.merchant}</p>
          <p className="text-sm text-textSecondary">{transaction.date}</p>
        </div>
      </div>
      
      <div className="text-right">
        <p className={`font-semibold ${isSpend ? 'text-red-600' : 'text-green-600'}`}>
          {isSpend ? '-' : '+'}{Math.abs(transaction.amount).toFixed(2)} GHO
        </p>
        {transaction.reward > 0 && (
          <p className="text-sm text-accent">+{transaction.reward.toFixed(2)} reward</p>
        )}
      </div>
    </div>
  );
}