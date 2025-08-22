import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Rocket, TrendingUp, Shield, Users } from 'lucide-react'

export function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Rocket className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-gray-900">SolanaLaunchPad Pro</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/') ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                to="/launch"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/launch') ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Launch Token
              </Link>
              <Link
                to="/dashboard"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/dashboard') ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`}
              >
                Dashboard
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <WalletMultiButton className="!bg-primary !rounded-md !font-medium" />
          </div>
        </div>
      </div>
    </nav>
  )
}