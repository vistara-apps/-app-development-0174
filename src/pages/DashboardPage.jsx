import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { Tabs } from '../components/Tabs'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar,
  Eye,
  Edit,
  BarChart3,
  Shield,
  Rocket
} from 'lucide-react'

export function DashboardPage() {
  const [projects] = useState([
    {
      id: 1,
      name: 'DeFi Protocol Token',
      symbol: 'DPT',
      status: 'Active',
      raised: 150000,
      target: 200000,
      investors: 45,
      daysLeft: 12,
      launchDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Gaming Platform Token',
      symbol: 'GPT',
      status: 'Upcoming',
      raised: 0,
      target: 500000,
      investors: 0,
      daysLeft: 30,
      launchDate: '2024-02-01'
    },
    {
      id: 3,
      name: 'NFT Marketplace Token',
      symbol: 'NMT',
      status: 'Completed',
      raised: 300000,
      target: 300000,
      investors: 120,
      daysLeft: 0,
      launchDate: '2023-12-01'
    }
  ])

  const stats = [
    {
      title: 'Total Raised',
      value: '$450,000',
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Active Projects',
      value: '2',
      change: '+1',
      icon: Rocket,
      color: 'text-blue-600'
    },
    {
      title: 'Total Investors',
      value: '165',
      change: '+23',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      title: 'Success Rate',
      value: '85%',
      change: '+5%',
      icon: TrendingUp,
      color: 'text-green-600'
    }
  ]

  const tabsData = [
    {
      label: 'Overview',
      content: <OverviewContent projects={projects} stats={stats} />
    },
    {
      label: 'Projects',
      content: <ProjectsContent projects={projects} />
    },
    {
      label: 'Analytics',
      content: <AnalyticsContent />
    },
    {
      label: 'Settings',
      content: <SettingsContent />
    }
  ]

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Dashboard
            </h1>
            <p className="text-muted">
              Manage your token launches and track performance
            </p>
          </div>
          
          <Link to="/launch">
            <Button variant="primary" className="flex items-center">
              <Rocket className="mr-2 h-4 w-4" />
              New Launch
            </Button>
          </Link>
        </div>

        <Tabs tabs={tabsData} />
      </div>
    </div>
  )
}

function OverviewContent({ projects, stats }) {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
                <p className={`text-sm mt-1 ${stat.color}`}>
                  {stat.change} from last month
                </p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Projects */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Projects
          </h2>
          <Link to="/launch">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
        
        <div className="space-y-4">
          {projects.slice(0, 3).map((project) => (
            <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-medium text-sm">
                    {project.symbol}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{project.name}</h3>
                  <p className="text-sm text-muted">{project.symbol}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'Active' ? 'bg-green-100 text-green-800' :
                    project.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-muted">
                  ${project.raised.toLocaleString()} raised
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function ProjectsContent({ projects }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          All Projects
        </h2>
        <Link to="/launch">
          <Button variant="primary">
            Create New Project
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-medium">
                    {project.symbol}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-muted">{project.symbol}</p>
                </div>
              </div>
              
              <span className={`px-3 py-1 text-xs rounded-full ${
                project.status === 'Active' ? 'bg-green-100 text-green-800' :
                project.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {project.status}
              </span>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Progress</span>
                <span className="font-medium">
                  ${project.raised.toLocaleString()} / ${project.target.toLocaleString()}
                </span>
              </div>
              <Progress 
                value={project.raised} 
                max={project.target} 
              />
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Investors</span>
                  <p className="font-medium">{project.investors}</p>
                </div>
                <div>
                  <span className="text-muted">Days Left</span>
                  <p className="font-medium">{project.daysLeft}</p>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Link to={`/project/${project.id}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  <Eye className="mr-2 h-4 w-4" />
                  View
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="flex-1">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function AnalyticsContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">
        Analytics & Insights
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Investment Trends</h3>
            <BarChart3 className="h-5 w-5 text-muted" />
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-muted">Chart visualization would go here</p>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900">Investor Demographics</h3>
            <Users className="h-5 w-5 text-muted" />
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-muted">Demographics chart would go here</p>
          </div>
        </Card>
      </div>
      
      <Card>
        <h3 className="font-medium text-gray-900 mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">98.5%</p>
            <p className="text-sm text-muted">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">2.3x</p>
            <p className="text-sm text-muted">Avg. Oversubscription</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">72hrs</p>
            <p className="text-sm text-muted">Avg. Time to Fill</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

function SettingsContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">
        Account Settings
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-medium text-gray-900 mb-4">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                className="input"
                placeholder="Your company name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="input"
                placeholder="your@email.com"
              />
            </div>
            <Button variant="primary" size="sm">
              Save Changes
            </Button>
          </div>
        </Card>
        
        <Card>
          <h3 className="font-medium text-gray-900 mb-4">Security Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                <p className="text-sm text-muted">Add an extra layer of security</p>
              </div>
              <Button variant="outline" size="sm">
                Enable
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">API Keys</p>
                <p className="text-sm text-muted">Manage your API access</p>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-gray-900">Subscription Plan</h3>
          <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
            Pro Plan
          </span>
        </div>
        <p className="text-muted mb-4">
          You're currently on the Pro plan with access to advanced features.
        </p>
        <div className="flex space-x-4">
          <Button variant="outline">
            Change Plan
          </Button>
          <Button variant="outline">
            Billing History
          </Button>
        </div>
      </Card>
    </div>
  )
}