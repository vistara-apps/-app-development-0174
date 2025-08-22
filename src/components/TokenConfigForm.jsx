import React, { useState } from 'react'
import { Input } from './Input'
import { Card } from './Card'
import { Calendar, DollarSign, TrendingUp, Users } from 'lucide-react'

export function TokenConfigForm() {
  const [formData, setFormData] = useState({
    tokenPrice: '',
    totalTokens: '',
    hardCap: '',
    softCap: '',
    startDate: '',
    endDate: '',
    vestingPeriod: '',
    currency: 'USDC'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Token Sale Configuration
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Token Price"
            name="tokenPrice"
            type="number"
            step="0.001"
            placeholder="0.10"
            value={formData.tokenPrice}
            onChange={handleChange}
            icon={DollarSign}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency
            </label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="input"
            >
              <option value="USDC">USDC</option>
              <option value="SOL">SOL</option>
              <option value="USDT">USDT</option>
            </select>
          </div>
          
          <Input
            label="Total Tokens for Sale"
            name="totalTokens"
            type="number"
            placeholder="100000"
            value={formData.totalTokens}
            onChange={handleChange}
            icon={TrendingUp}
          />
          
          <Input
            label="Hard Cap"
            name="hardCap"
            type="number"
            placeholder="10000"
            value={formData.hardCap}
            onChange={handleChange}
            icon={DollarSign}
          />
          
          <Input
            label="Soft Cap"
            name="softCap"
            type="number"
            placeholder="5000"
            value={formData.softCap}
            onChange={handleChange}
            icon={DollarSign}
          />
          
          <Input
            label="Start Date"
            name="startDate"
            type="datetime-local"
            value={formData.startDate}
            onChange={handleChange}
            icon={Calendar}
          />
          
          <Input
            label="End Date"
            name="endDate"
            type="datetime-local"
            value={formData.endDate}
            onChange={handleChange}
            icon={Calendar}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vesting Period
            </label>
            <select
              name="vestingPeriod"
              value={formData.vestingPeriod}
              onChange={handleChange}
              className="input"
            >
              <option value="">Select vesting period</option>
              <option value="none">No Vesting</option>
              <option value="3months">3 Months</option>
              <option value="6months">6 Months</option>
              <option value="12months">12 Months</option>
              <option value="24months">24 Months</option>
            </select>
          </div>
        </div>
      </div>
      
      <Card className="bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <Users className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">
              Token Sale Summary
            </h4>
            <div className="mt-2 text-sm text-blue-700 space-y-1">
              <p>• Total raise target: {formData.hardCap || '0'} {formData.currency}</p>
              <p>• Token allocation: {formData.totalTokens || '0'} tokens</p>
              <p>• Price per token: {formData.tokenPrice || '0'} {formData.currency}</p>
              <p>• Minimum raise: {formData.softCap || '0'} {formData.currency}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}