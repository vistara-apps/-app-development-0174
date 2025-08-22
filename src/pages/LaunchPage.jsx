import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TokenConfigForm } from '../components/TokenConfigForm'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { CheckCircle, Circle, Rocket } from 'lucide-react'

export function LaunchPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [projectData, setProjectData] = useState({})
  
  const steps = [
    { 
      title: 'Project Details', 
      description: 'Basic information about your token project',
      completed: false 
    },
    { 
      title: 'Token Configuration', 
      description: 'Set up your token parameters and sale details',
      completed: false 
    },
    { 
      title: 'Smart Contract', 
      description: 'Select and customize your smart contract template',
      completed: false 
    },
    { 
      title: 'KYC/AML Setup', 
      description: 'Configure investor verification requirements',
      completed: false 
    },
    { 
      title: 'Staking Pools', 
      description: 'Set up tiered staking for early access',
      completed: false 
    },
    { 
      title: 'Review & Launch', 
      description: 'Final review and deployment',
      completed: false 
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleLaunch = () => {
    // Here you would actually deploy the token and create the project
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Launch Your Token
          </h1>
          <p className="text-lg text-muted">
            Follow these steps to create a secure and compliant token launch
          </p>
        </div>

        {/* Progress Steps */}
        <Card className="mb-8">
          <div className="mb-6">
            <Progress 
              value={currentStep + 1} 
              max={steps.length} 
              showLabel 
              className="mb-4"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex flex-col items-center text-center p-3 rounded-lg transition-colors ${
                  index === currentStep ? 'bg-primary/10' : 'bg-gray-50'
                }`}
              >
                <div className="mb-2">
                  {index < currentStep ? (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  ) : index === currentStep ? (
                    <Circle className="h-6 w-6 text-primary fill-current" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-400" />
                  )}
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Step Content */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Step {currentStep + 1}: {steps[currentStep].title}
            </h2>
            <p className="text-muted">
              {steps[currentStep].description}
            </p>
          </div>

          {currentStep === 0 && <ProjectDetailsForm />}
          {currentStep === 1 && <TokenConfigForm />}
          {currentStep === 2 && <SmartContractForm />}
          {currentStep === 3 && <KYCSetupForm />}
          {currentStep === 4 && <StakingPoolsForm />}
          {currentStep === 5 && <ReviewForm />}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button
                variant="primary"
                onClick={handleLaunch}
                className="flex items-center"
              >
                <Rocket className="mr-2 h-4 w-4" />
                Launch Token
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

// Individual form components for each step
function ProjectDetailsForm() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Name
          </label>
          <input
            type="text"
            className="input"
            placeholder="Enter your project name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Token Name
          </label>
          <input
            type="text"
            className="input"
            placeholder="Enter token name"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Token Symbol
          </label>
          <input
            type="text"
            className="input"
            placeholder="e.g. ABC"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website URL
          </label>
          <input
            type="url"
            className="input"
            placeholder="https://yourproject.com"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Description
        </label>
        <textarea
          className="input h-24"
          placeholder="Describe your project..."
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Whitepaper URL
        </label>
        <input
          type="url"
          className="input"
          placeholder="Link to your whitepaper"
        />
      </div>
    </div>
  )
}

function SmartContractForm() {
  const [selectedTemplate, setSelectedTemplate] = useState('standard')
  
  const templates = [
    {
      id: 'standard',
      name: 'Standard Token',
      description: 'Basic ERC-20 compatible token with standard features',
      audited: true,
      features: ['Transfer', 'Approve', 'Burn', 'Mint (owner only)']
    },
    {
      id: 'governance',
      name: 'Governance Token',
      description: 'Token with built-in governance and voting capabilities',
      audited: true,
      features: ['All Standard features', 'Voting', 'Delegation', 'Proposals']
    },
    {
      id: 'deflationary',
      name: 'Deflationary Token',
      description: 'Token with automatic burn mechanism on transfers',
      audited: true,
      features: ['All Standard features', 'Auto-burn', 'Reflection rewards']
    }
  ]
  
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Select Smart Contract Template
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedTemplate === template.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{template.name}</h4>
                {template.audited && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    Audited
                  </span>
                )}
              </div>
              <p className="text-sm text-muted mb-3">{template.description}</p>
              <ul className="text-xs text-gray-600 space-y-1">
                {template.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Contract Parameters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Initial Supply
            </label>
            <input
              type="number"
              className="input"
              placeholder="1000000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Decimals
            </label>
            <input
              type="number"
              className="input"
              defaultValue="18"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function KYCSetupForm() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          KYC/AML Configuration
        </h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="require-kyc"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label htmlFor="require-kyc" className="ml-2 text-sm text-gray-700">
              Require KYC verification for all investors
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="require-aml"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label htmlFor="require-aml" className="ml-2 text-sm text-gray-700">
              Enable AML screening
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="accredited-only"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label htmlFor="accredited-only" className="ml-2 text-sm text-gray-700">
              Restrict to accredited investors only
            </label>
          </div>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Minimum Investment (USDC)
        </label>
        <input
          type="number"
          className="input"
          placeholder="100"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Maximum Investment (USDC)
        </label>
        <input
          type="number"
          className="input"
          placeholder="10000"
        />
      </div>
    </div>
  )
}

function StakingPoolsForm() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Staking Pool Configuration
        </h3>
        <div className="space-y-6">
          <div className="p-4 border border-gray-300 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-4">Bronze Tier</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Stake Amount
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="1000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  APY (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bonus Allocation (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="5"
                />
              </div>
            </div>
          </div>
          
          <div className="p-4 border border-gray-300 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-4">Silver Tier</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Stake Amount
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="5000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  APY (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="15"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bonus Allocation (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="10"
                />
              </div>
            </div>
          </div>
          
          <div className="p-4 border border-gray-300 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-4">Gold Tier</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Stake Amount
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="10000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  APY (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bonus Allocation (%)
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="15"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ReviewForm() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Launch Review
        </h3>
        <p className="text-muted mb-6">
          Please review your configuration before launching your token sale.
        </p>
        
        <div className="space-y-4">
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">Project Name:</span>
            <span className="text-sm text-gray-900">Example Project</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">Token Symbol:</span>
            <span className="text-sm text-gray-900">EXP</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">Initial Supply:</span>
            <span className="text-sm text-gray-900">1,000,000 EXP</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">KYC Required:</span>
            <span className="text-sm text-gray-900">Yes</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-600">Staking Pools:</span>
            <span className="text-sm text-gray-900">3 Tiers Configured</span>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="text-sm font-medium text-yellow-800 mb-2">
            Important Notice
          </h4>
          <p className="text-sm text-yellow-700">
            Once launched, some configurations cannot be changed. Please ensure all details are correct before proceeding.
          </p>
        </div>
      </div>
    </div>
  )
}