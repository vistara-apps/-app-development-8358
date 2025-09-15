import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Gift, Lock, Unlock, Plus, Minus } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import Modal from './ui/Modal';
import Tabs from './ui/Tabs';

export default function RewardsStaking({ setCurrentView }) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [showStakeModal, setShowStakeModal] = useState(false);
  const [showUnstakeModal, setShowUnstakeModal] = useState(false);

  const userStats = {
    totalStaked: 500.00,
    totalRewards: 23.67,
    currentAPY: 4.2,
    availableBalance: 1247.83,
    pendingRewards: 2.15
  };

  const stakingPools = [
    {
      id: 1,
      name: 'GHO Base Pool',
      apy: 4.2,
      tvl: '2.4M',
      userStaked: 500.00,
      lockPeriod: 'Flexible',
      description: 'Flexible staking with daily reward distribution'
    },
    {
      id: 2,
      name: 'GHO 30-Day Lock',
      apy: 6.8,
      tvl: '1.2M',
      userStaked: 0,
      lockPeriod: '30 days',
      description: 'Higher rewards with 30-day commitment'
    },
    {
      id: 3,
      name: 'GHO 90-Day Lock',
      apy: 9.5,
      tvl: '800K',
      userStaked: 0,
      lockPeriod: '90 days',
      description: 'Premium rewards for long-term stakers'
    }
  ];

  const rewardsHistory = [
    { id: 1, date: '2024-01-15', amount: 0.58, type: 'Staking Reward', pool: 'GHO Base Pool' },
    { id: 2, date: '2024-01-14', amount: 0.57, type: 'Staking Reward', pool: 'GHO Base Pool' },
    { id: 3, date: '2024-01-13', amount: 1.25, type: 'Cashback', pool: 'Merchant Purchase' },
    { id: 4, date: '2024-01-12', amount: 0.56, type: 'Staking Reward', pool: 'GHO Base Pool' },
  ];

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'pools', label: 'Staking Pools' },
    { value: 'history', label: 'Rewards History' }
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => setCurrentView('dashboard')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">Rewards & Staking</h1>
          <p className="text-textSecondary">Earn rewards by staking your GHO tokens</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Staked"
          value={`${userStats.totalStaked.toFixed(2)} GHO`}
          icon={<Lock className="w-5 h-5" />}
          color="text-primary"
        />
        <StatsCard
          title="Total Rewards"
          value={`${userStats.totalRewards.toFixed(2)} GHO`}
          icon={<Gift className="w-5 h-5" />}
          color="text-accent"
        />
        <StatsCard
          title="Current APY"
          value={`${userStats.currentAPY.toFixed(1)}%`}
          icon={<TrendingUp className="w-5 h-5" />}
          color="text-green-600"
        />
        <StatsCard
          title="Available Balance"
          value={`${userStats.availableBalance.toFixed(2)} GHO`}
          icon={<Unlock className="w-5 h-5" />}
          color="text-blue-600"
        />
      </div>

      {/* Pending Rewards */}
      {userStats.pendingRewards > 0 && (
        <Card className="p-4 bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-accent">Pending Rewards</h3>
              <p className="text-2xl font-bold">{userStats.pendingRewards.toFixed(2)} GHO</p>
            </div>
            <Button className="bg-accent hover:bg-accent/90">
              Claim Rewards
            </Button>
          </div>
        </Card>
      )}

      {/* Tab Navigation */}
      <Tabs
        options={tabs}
        value={selectedTab}
        onChange={setSelectedTab}
      />

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <OverviewTab
          userStats={userStats}
          onStake={() => setShowStakeModal(true)}
          onUnstake={() => setShowUnstakeModal(true)}
        />
      )}

      {selectedTab === 'pools' && (
        <PoolsTab
          pools={stakingPools}
          onStake={() => setShowStakeModal(true)}
        />
      )}

      {selectedTab === 'history' && (
        <HistoryTab history={rewardsHistory} />
      )}

      {/* Modals */}
      {showStakeModal && (
        <StakeModal
          availableBalance={userStats.availableBalance}
          onClose={() => setShowStakeModal(false)}
        />
      )}

      {showUnstakeModal && (
        <UnstakeModal
          stakedAmount={userStats.totalStaked}
          onClose={() => setShowUnstakeModal(false)}
        />
      )}
    </div>
  );
}

function StatsCard({ title, value, icon, color }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-textSecondary">{title}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
        <div className={`p-2 bg-primary/10 rounded-lg ${color}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}

function OverviewTab({ userStats, onStake, onUnstake }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Staking Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Your Staking</h3>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-textSecondary">Staked Amount</span>
            <span className="font-semibold">{userStats.totalStaked.toFixed(2)} GHO</span>
          </div>
          <div className="flex justify-between">
            <span className="text-textSecondary">Current APY</span>
            <span className="font-semibold text-green-600">{userStats.currentAPY.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-textSecondary">Daily Rewards</span>
            <span className="font-semibold text-accent">
              ~{((userStats.totalStaked * userStats.currentAPY / 100) / 365).toFixed(3)} GHO
            </span>
          </div>
          <div className="flex space-x-3 pt-4">
            <Button onClick={onStake} className="flex-1">
              <Plus className="w-4 h-4 mr-2" />
              Stake More
            </Button>
            <Button variant="outline" onClick={onUnstake} className="flex-1">
              <Minus className="w-4 h-4 mr-2" />
              Unstake
            </Button>
          </div>
        </div>
      </Card>

      {/* Rewards Calculator */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Rewards Calculator</h3>
        <RewardsCalculator currentAPY={userStats.currentAPY} />
      </Card>
    </div>
  );
}

function RewardsCalculator({ currentAPY }) {
  const [amount, setAmount] = useState('100');
  const [period, setPeriod] = useState('year');

  const calculateRewards = () => {
    const principal = parseFloat(amount) || 0;
    const apy = currentAPY / 100;
    
    switch (period) {
      case 'day':
        return (principal * apy / 365).toFixed(3);
      case 'month':
        return (principal * apy / 12).toFixed(2);
      case 'year':
        return (principal * apy).toFixed(2);
      default:
        return '0.00';
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Amount to Stake</label>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Time Period</label>
        <div className="grid grid-cols-3 gap-2">
          {['day', 'month', 'year'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`p-2 rounded-lg text-sm capitalize transition-colors ${
                period === p
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border hover:bg-primary/10'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-accent/10 rounded-lg p-4">
        <p className="text-sm text-textSecondary">Estimated Rewards</p>
        <p className="text-2xl font-bold text-accent">{calculateRewards()} GHO</p>
        <p className="text-xs text-textSecondary mt-1">
          Based on current APY of {currentAPY.toFixed(1)}%
        </p>
      </div>
    </div>
  );
}

function PoolsTab({ pools, onStake }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {pools.map((pool) => (
        <PoolCard key={pool.id} pool={pool} onStake={onStake} />
      ))}
    </div>
  );
}

function PoolCard({ pool, onStake }) {
  const hasStaked = pool.userStaked > 0;
  
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold">{pool.name}</h3>
          <span className={`px-2 py-1 rounded text-xs ${
            pool.lockPeriod === 'Flexible' 
              ? 'bg-green-100 text-green-700' 
              : 'bg-yellow-100 text-yellow-700'
          }`}>
            {pool.lockPeriod}
          </span>
        </div>
        
        <p className="text-sm text-textSecondary">{pool.description}</p>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-textSecondary">APY</span>
            <span className="font-semibold text-green-600">{pool.apy.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-textSecondary">TVL</span>
            <span className="font-semibold">{pool.tvl} GHO</span>
          </div>
          {hasStaked && (
            <div className="flex justify-between">
              <span className="text-sm text-textSecondary">Your Stake</span>
              <span className="font-semibold text-primary">{pool.userStaked.toFixed(2)} GHO</span>
            </div>
          )}
        </div>
        
        <Button 
          onClick={onStake} 
          className="w-full"
          variant={hasStaked ? "outline" : "default"}
        >
          {hasStaked ? 'Add More' : 'Stake Now'}
        </Button>
      </div>
    </Card>
  );
}

function HistoryTab({ history }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Rewards History</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 bg-surface border border-border rounded-lg">
            <div>
              <p className="font-medium">{item.type}</p>
              <p className="text-sm text-textSecondary">{item.pool}</p>
              <p className="text-xs text-textSecondary">{item.date}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-accent">+{item.amount.toFixed(2)} GHO</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function StakeModal({ availableBalance, onClose }) {
  const [amount, setAmount] = useState('');
  const [selectedPool, setSelectedPool] = useState('flexible');

  const pools = [
    { id: 'flexible', name: 'Flexible Staking', apy: 4.2, lockPeriod: 'None' },
    { id: '30day', name: '30-Day Lock', apy: 6.8, lockPeriod: '30 days' },
    { id: '90day', name: '90-Day Lock', apy: 9.5, lockPeriod: '90 days' }
  ];

  const handleStake = () => {
    // Implement staking logic
    console.log(`Staking ${amount} GHO in ${selectedPool} pool`);
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Stake GHO</h3>
        
        <div>
          <label className="block text-sm font-medium mb-2">Select Pool</label>
          <div className="space-y-2">
            {pools.map((pool) => (
              <button
                key={pool.id}
                onClick={() => setSelectedPool(pool.id)}
                className={`w-full p-3 text-left rounded-lg border transition-colors ${
                  selectedPool === pool.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:bg-surface'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{pool.name}</p>
                    <p className="text-sm text-textSecondary">Lock: {pool.lockPeriod}</p>
                  </div>
                  <p className="font-semibold text-green-600">{pool.apy.toFixed(1)}% APY</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Amount to Stake</label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
          <p className="text-sm text-textSecondary mt-1">
            Available: {availableBalance.toFixed(2)} GHO
          </p>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleStake}
            disabled={!amount || parseFloat(amount) <= 0}
            className="flex-1"
          >
            Stake GHO
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function UnstakeModal({ stakedAmount, onClose }) {
  const [amount, setAmount] = useState('');

  const handleUnstake = () => {
    // Implement unstaking logic
    console.log(`Unstaking ${amount} GHO`);
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Unstake GHO</h3>
        
        <div>
          <label className="block text-sm font-medium mb-2">Amount to Unstake</label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
          <p className="text-sm text-textSecondary mt-1">
            Staked: {stakedAmount.toFixed(2)} GHO
          </p>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> Unstaking from locked pools may have penalties or waiting periods.
          </p>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleUnstake}
            disabled={!amount || parseFloat(amount) <= 0}
            className="flex-1"
          >
            Unstake GHO
          </Button>
        </div>
      </div>
    </Modal>
  );
}