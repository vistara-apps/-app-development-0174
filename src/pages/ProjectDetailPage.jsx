import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { Tabs } from '../components/Tabs'
import { 
  Calendar, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Shield, 
  ExternalLink,
  Copy,
  Award,
  Clock
} from 'lucide-react'

export function ProjectDetailPage() {
  const { id } = useParams()
  
  // Mock project data
  const project = {
    id: id,
    name: 'DeFi Protocol Token',
    symbol: 'DPT',
    description: 'A revolutionary DeFi protocol that enables seamless cross-chain liquidity provision and yield farming with automated strategies.',
    website: 'https://defiprotocol.example.com',
    whitepaper: 'https://defiprotocol.example.com/whitepaper.pdf',
    contractAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    status: 'Active',
    raised: 150000,
    target: 200000,
    investors: 45,
    tokenPrice: 0.10,
    startDate: '2024-01-15T10:00:00Z',
    endDate: '2024-02-15T10:00:00Z',
    totalSupply: 1000000,
    tokensForSale: 500000,
    softCap: 100000,
    hardCap: 200000,
    vestingPeriod: '6 months',
    kycRequired: true,
    stakingPools: [
      { tier: 'Bronze', minStake: 1000, apy: 10, bonus: 5 },
      { tier: 'Silver', minStake: 5000, apy: 15, bonus: 10 },
      { tier: 'Gold', minStake: 10000, apy: 20, bonus: 15 }
    ]
  }

  const daysLeft = Math.ceil((new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24))
  const progressPercentage = (project.raised / project.target) * 100

  const tabsData = [
    {
      label: 'Overview',
      content: <OverviewTab project={project} />
    },
    {
      label: 'Tokenomics',
      content: <TokenomicsTab project={project} />
    },
    {
      label: 'Staking',
      content: <StakingTab project={project} />
    },
    {
      label: 'Investors',
      content: <InvestorsTab project={project} />
    },
    {
      label: 'Documents',
      content: <DocumentsTab project={project} />
    }
  ]

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">
                  {project.symbol}
                </span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {project.name}
                </h1>
                <p className="text-muted">
                  {project.symbol} • Contract: {project.contractAddress.slice(0, 8)}...
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                project.status === 'Active' ? 'bg-green-100 text-green-800' :
                project.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {project.status}
              </span>
              <Link to={`/invest/${project.id}`}>
                <Button variant="primary">
                  Invest Now
                </Button>
              </Link>
            </div>
          </div>
          
          <p className="text-lg text-gray-700 max-w-3xl">
            {project.description}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              ${project.raised.toLocaleString()}
            </p>
            <p className="text-sm text-muted">Raised</p>
          </Card>
          
          <Card className="text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {project.investors}
            </p>
            <p className="text-sm text-muted">Investors</p>
          </Card>
          
          <Card className="text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              ${project.tokenPrice}
            </p>
            <p className="text-sm text-muted">Token Price</p>
          </Card>
          
          <Card className="text-center">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {daysLeft}
            </p>
            <p className="text-sm text-muted">Days Left</p>
          </Card>
        </div>

        {/* Progress Section */}
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Funding Progress
            </h2>
            <span className="text-lg font-medium text-gray-900">
              {progressPercentage.toFixed(1)}% Complete
            </span>
          </div>
          
          <Progress 
            value={project.raised} 
            max={project.target} 
            className="mb-4"
          />
          
          <div className="flex justify-between text-sm text-muted">
            <span>Soft Cap: ${project.softCap.toLocaleString()}</span>
            <span>Hard Cap: ${project.hardCap.toLocaleString()}</span>
          </div>
        </Card>

        {/* Tabs Content */}
        <Tabs tabs={tabsData} />
      </div>
    </div>
  )
}

function OverviewTab({ project }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Project Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted">Total Supply:</span>
              <span className="font-medium">{project.totalSupply.toLocaleString()} {project.symbol}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Tokens for Sale:</span>
              <span className="font-medium">{project.tokensForSale.toLocaleString()} {project.symbol}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Token Price:</span>
              <span className="font-medium">${project.tokenPrice} USDC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Vesting Period:</span>
              <span className="font-medium">{project.vestingPeriod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">KYC Required:</span>
              <span className="flex items-center">
                {project.kycRequired ? (
                  <>
                    <Shield className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-green-600 font-medium">Yes</span>
                  </>
                ) : (
                  <span className="text-gray-600">No</span>
                )}
              </span>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Important Dates
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted">Sale Start:</span>
              <span className="font-medium">
                {new Date(project.startDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Sale End:</span>
              <span className="font-medium">
                {new Date(project.endDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Token Distribution:</span>
              <span className="font-medium">
                {new Date(new Date(project.endDate).getTime() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
              </span>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Smart Contract
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted">Contract Address:</label>
              <div className="flex items-center space-x-2 mt-1">
                <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                  {project.contractAddress}
                </code>
                <Button variant="outline" size="sm" className="p-2">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-600 font-medium">
                Audited & Verified
              </span>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            External Links
          </h3>
          <div className="space-y-3">
            <a 
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-primary hover:text-primary/80"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Project Website</span>
            </a>
            <a 
              href={project.whitepaper}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-primary hover:text-primary/80"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Whitepaper</span>
            </a>
          </div>
        </Card>
      </div>
    </div>
  )
}

function TokenomicsTab({ project }) {
  const tokenDistribution = [
    { category: 'Public Sale', percentage: 50, amount: 500000 },
    { category: 'Team & Advisors', percentage: 20, amount: 200000 },
    { category: 'Development', percentage: 15, amount: 150000 },
    { category: 'Marketing', percentage: 10, amount: 100000 },
    { category: 'Reserve', percentage: 5, amount: 50000 }
  ]
  
  return (
    <div className="space-y-8">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Token Distribution
        </h3>
        <div className="space-y-4">
          {tokenDistribution.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}
                />
                <span className="font-medium text-gray-900">{item.category}</span>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{item.percentage}%</p>
                <p className="text-sm text-muted">{item.amount.toLocaleString()} tokens</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Sale Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Soft Cap:</span>
              <span className="font-medium">${project.softCap.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Hard Cap:</span>
              <span className="font-medium">${project.hardCap.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Min Investment:</span>
              <span className="font-medium">$100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Max Investment:</span>
              <span className="font-medium">$10,000</span>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Vesting Schedule
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Public Sale:</span>
              <span className="font-medium">No vesting</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Team:</span>
              <span className="font-medium">12 months cliff, 24 months linear</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Development:</span>
              <span className="font-medium">6 months cliff, 18 months linear</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Marketing:</span>
              <span className="font-medium">3 months cliff, 12 months linear</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function StakingTab({ project }) {
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Staking Tiers
        </h3>
        <p className="text-muted mb-6">
          Stake tokens to earn rewards and gain early access to future sales.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.stakingPools.map((pool, index) => (
            <div 
              key={index}
              className="p-6 border-2 border-gray-200 rounded-lg text-center hover:border-primary transition-colors"
            >
              <div className="mb-4">
                <Award className="h-8 w-8 mx-auto text-primary mb-2" />
                <h4 className="text-lg font-semibold text-gray-900">
                  {pool.tier} Tier
                </h4>
              </div>
              
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-sm text-muted">Min Stake Amount</p>
                  <p className="text-xl font-bold text-gray-900">
                    {pool.minStake.toLocaleString()} {project.symbol}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-muted">APY</p>
                  <p className="text-lg font-semibold text-green-600">
                    {pool.apy}%
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-muted">Sale Bonus</p>
                  <p className="text-lg font-semibold text-blue-600">
                    +{pool.bonus}%
                  </p>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                Stake Now
              </Button>
            </div>
          ))}
        </div>
      </Card>
      
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Staking Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">5,000</p>
            <p className="text-sm text-muted">Tokens Staked</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">Silver</p>
            <p className="text-sm text-muted">Current Tier</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">750</p>
            <p className="text-sm text-muted">Rewards Earned</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

function InvestorsTab({ project }) {
  const investors = [
    { address: '7xKX...gAsU', amount: 5000, tier: 'Gold', joinDate: '2024-01-16' },
    { address: '9mPQ...dFhT', amount: 2500, tier: 'Silver', joinDate: '2024-01-17' },
    { address: '3nRL...kJmN', amount: 1200, tier: 'Bronze', joinDate: '2024-01-18' },
    { address: '8vQW...pLrZ', amount: 800, tier: 'Bronze', joinDate: '2024-01-19' },
    { address: '4dFG...mKnP', amount: 3200, tier: 'Silver', joinDate: '2024-01-20' }
  ]
  
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Investor List
          </h3>
          <span className="text-sm text-muted">
            {project.investors} total investors
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-sm font-medium text-gray-600">
                  Wallet Address
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">
                  Investment
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">
                  Tier
                </th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">
                  Join Date
                </th>
              </tr>
            </thead>
            <tbody>
              {investors.map((investor, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                      {investor.address}
                    </code>
                  </td>
                  <td className="py-3 font-medium">
                    ${investor.amount.toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      investor.tier === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                      investor.tier === 'Silver' ? 'bg-gray-100 text-gray-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {investor.tier}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-muted">
                    {new Date(investor.joinDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function DocumentsTab({ project }) {
  const documents = [
    { name: 'Whitepaper', type: 'PDF', size: '2.3 MB', url: project.whitepaper },
    { name: 'Smart Contract Audit', type: 'PDF', size: '1.8 MB', url: '#' },
    { name: 'Token Economics', type: 'PDF', size: '900 KB', url: '#' },
    { name: 'Legal Opinion', type: 'PDF', size: '1.2 MB', url: '#' },
    { name: 'Project Roadmap', type: 'PDF', size: '750 KB', url: '#' }
  ]
  
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Project Documents
        </h3>
        
        <div className="space-y-4">
          {documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-red-600 font-medium text-sm">PDF</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{doc.name}</p>
                  <p className="text-sm text-muted">{doc.size}</p>
                </div>
              </div>
              
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-2 h-4 w-4" />
                View
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}