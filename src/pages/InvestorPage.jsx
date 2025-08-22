import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Progress } from '../components/Progress'
import { Modal } from '../components/Modal'
import { useWallet } from '@solana/wallet-adapter-react'
import { 
  Shield, 
  DollarSign, 
  TrendingUp, 
  CheckCircle, 
  AlertTriangle,
  Wallet,
  ArrowRight
} from 'lucide-react'

export function InvestorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { connected, publicKey } = useWallet()
  
  const [investmentAmount, setInvestmentAmount] = useState('')
  const [kycStatus, setKycStatus] = useState('pending') // pending, verified, failed
  const [isInvesting, setIsInvesting] = useState(false)
  const [showKycModal, setShowKycModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  
  // Mock project data
  const project = {
    id: id,
    name: 'DeFi Protocol Token',
    symbol: 'DPT',
    tokenPrice: 0.10,
    raised: 150000,
    target: 200000,
    minInvestment: 100,
    maxInvestment: 10000,
    kycRequired: true,
    stakingTiers: [
      { tier: 'Bronze', minStake: 1000, bonus: 5 },
      { tier: 'Silver', minStake: 5000, bonus: 10 },
      { tier: 'Gold', minStake: 10000, bonus: 15 }
    ]
  }
  
  const userStakeAmount = 5000 // Mock user stake
  const userTier = userStakeAmount >= 10000 ? 'Gold' : 
                   userStakeAmount >= 5000 ? 'Silver' : 
                   userStakeAmount >= 1000 ? 'Bronze' : 'None'
  const tierBonus = userStakeAmount >= 10000 ? 15 : 
                    userStakeAmount >= 5000 ? 10 : 
                    userStakeAmount >= 1000 ? 5 : 0
  
  const tokensToReceive = investmentAmount ? 
    (parseFloat(investmentAmount) / project.tokenPrice) * (1 + tierBonus / 100) : 0

  const handleInvest = async () => {
    if (!connected) {
      alert('Please connect your wallet first')
      return
    }
    
    if (project.kycRequired && kycStatus !== 'verified') {
      setShowKycModal(true)
      return
    }
    
    setIsInvesting(true)
    
    // Simulate investment transaction
    setTimeout(() => {
      setIsInvesting(false)
      setShowSuccessModal(true)
    }, 3000)
  }
  
  const handleKycComplete = () => {
    setKycStatus('verified')
    setShowKycModal(false)
    setTimeout(() => {
      handleInvest()
    }, 500)
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Project Header */}
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">
                  {project.symbol}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {project.name}
                </h1>
                <p className="text-muted">
                  Token Price: ${project.tokenPrice} USDC
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-muted">Progress</p>
              <p className="text-lg font-semibold">
                ${project.raised.toLocaleString()} / ${project.target.toLocaleString()}
              </p>
            </div>
          </div>
          
          <Progress 
            value={project.raised} 
            max={project.target} 
            showLabel
          />
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Investment Form */}
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Make Investment
              </h2>
              
              {!connected && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
                  <div className="flex items-center space-x-2">
                    <Wallet className="h-5 w-5 text-orange-600" />
                    <p className="text-orange-800 font-medium">
                      Connect your wallet to invest
                    </p>
                  </div>
                </div>
              )}
              
              {project.kycRequired && kycStatus !== 'verified' && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-6">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <p className="text-blue-800 font-medium">
                      KYC verification required for investment
                    </p>
                  </div>
                  {kycStatus === 'pending' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2"
                      onClick={() => setShowKycModal(true)}
                    >
                      Complete KYC
                    </Button>
                  )}
                </div>
              )}
              
              <div className="space-y-4">
                <Input
                  label="Investment Amount (USDC)"
                  type="number"
                  min={project.minInvestment}
                  max={project.maxInvestment}
                  placeholder={`Min: $${project.minInvestment}, Max: $${project.maxInvestment}`}
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(e.target.value)}
                  icon={DollarSign}
                />
                
                {investmentAmount && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Base tokens:</span>
                        <span>{(parseFloat(investmentAmount) / project.tokenPrice).toFixed(2)} {project.symbol}</span>
                      </div>
                      {tierBonus > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>{userTier} tier bonus ({tierBonus}%):</span>
                          <span>+{((parseFloat(investmentAmount) / project.tokenPrice) * (tierBonus / 100)).toFixed(2)} {project.symbol}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-semibold pt-2 border-t">
                        <span>Total tokens:</span>
                        <span>{tokensToReceive.toFixed(2)} {project.symbol}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleInvest}
                  disabled={!connected || !investmentAmount || isInvesting}
                >
                  {isInvesting ? (
                    'Processing Investment...'
                  ) : (
                    <>
                      Invest ${investmentAmount || '0'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </Card>
            
            {/* Staking Status */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Your Staking Status
              </h3>
              
              {userStakeAmount > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Staked Amount:</span>
                    <span className="font-semibold">{userStakeAmount.toLocaleString()} {project.symbol}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Current Tier:</span>
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      userTier === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                      userTier === 'Silver' ? 'bg-gray-100 text-gray-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {userTier}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Investment Bonus:</span>
                    <span className="font-semibold text-green-600">+{tierBonus}%</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-muted mb-4">
                    Stake tokens to earn bonuses on your investment
                  </p>
                  <Button variant="outline">
                    Start Staking
                  </Button>
                </div>
              )}
            </Card>
          </div>
          
          {/* Project Info & Staking Tiers */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Investment Limits
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">Minimum Investment:</span>
                  <span className="font-medium">${project.minInvestment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Maximum Investment:</span>
                  <span className="font-medium">${project.maxInvestment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Token Price:</span>
                  <span className="font-medium">${project.tokenPrice} USDC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">KYC Required:</span>
                  <span className="flex items-center">
                    {project.kycRequired ? (
                      <>
                        <Shield className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-green-600">Yes</span>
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
                Staking Tier Bonuses
              </h3>
              <div className="space-y-4">
                {project.stakingTiers.map((tier, index) => (
                  <div 
                    key={index}
                    className={`p-4 border rounded-lg ${
                      userTier === tier.tier ? 'border-primary bg-primary/5' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">
                        {tier.tier} Tier
                      </span>
                      {userTier === tier.tier && (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">
                        Min Stake: {tier.minStake.toLocaleString()} {project.symbol}
                      </span>
                      <span className="font-medium text-green-600">
                        +{tier.bonus}% bonus
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
        
        {/* KYC Modal */}
        <Modal
          isOpen={showKycModal}
          onClose={() => setShowKycModal(false)}
          title="Complete KYC Verification"
          className="sm:max-w-md"
        >
          <div className="text-center py-6">
            <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <p className="text-gray-700 mb-6">
              This project requires KYC verification for regulatory compliance. 
              Please complete the verification process to continue with your investment.
            </p>
            <div className="space-y-3">
              <Button
                variant="primary"
                className="w-full"
                onClick={handleKycComplete}
              >
                Start KYC Process
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowKycModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
        
        {/* Success Modal */}
        <Modal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="Investment Successful!"
          className="sm:max-w-md"
        >
          <div className="text-center py-6">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <p className="text-gray-700 mb-4">
              Your investment of ${investmentAmount} has been successfully processed!
            </p>
            <p className="text-sm text-muted mb-6">
              You will receive {tokensToReceive.toFixed(2)} {project.symbol} tokens 
              after the token distribution period.
            </p>
            <div className="space-y-3">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => navigate('/dashboard')}
              >
                View Dashboard
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowSuccessModal(false)}
              >
                Make Another Investment
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}