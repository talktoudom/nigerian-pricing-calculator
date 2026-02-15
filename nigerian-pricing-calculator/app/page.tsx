'use client'

import { useState, useEffect } from 'react'
import { Calculator, TrendingUp, AlertTriangle, RefreshCw, Info } from 'lucide-react'

type TabType = 'pricing' | 'profit'

interface PricingInputs {
  desiredMonthlyIncome: number
  jobsPerMonth: number
  hoursPerJob: number
  dataCost: number
  fuelCost: number
  electricityCost: number
  toolsCost: number
  miscCost: number
  inflationBuffer: number
  profitMargin: number
}

interface ProfitInputs {
  currentPrice: number
  jobsPerMonth: number
}

const formatCurrency = (amount: number): string => {
  return `₦${amount.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

const Tooltip = ({ text }: { text: string }) => (
  <div className="group relative inline-block ml-1">
    <Info className="w-4 h-4 text-gray-400 cursor-help" />
    <div className="invisible group-hover:visible absolute z-10 w-64 p-2 mt-1 text-xs text-white bg-gray-900 rounded-lg shadow-lg -left-28">
      {text}
    </div>
  </div>
)

export default function PricingCalculator() {
  const [activeTab, setActiveTab] = useState<TabType>('pricing')
  
  const [pricingInputs, setPricingInputs] = useState<PricingInputs>({
    desiredMonthlyIncome: 150000,
    jobsPerMonth: 4,
    hoursPerJob: 20,
    dataCost: 15000,
    fuelCost: 20000,
    electricityCost: 25000,
    toolsCost: 10000,
    miscCost: 5000,
    inflationBuffer: 15,
    profitMargin: 20,
  })

  const [profitInputs, setProfitInputs] = useState<ProfitInputs>({
    currentPrice: 50000,
    jobsPerMonth: 4,
  })

  // Load from localStorage on mount
  useEffect(() => {
    const savedPricing = localStorage.getItem('pricingInputs')
    const savedProfit = localStorage.getItem('profitInputs')
    
    if (savedPricing) {
      setPricingInputs(JSON.parse(savedPricing))
    }
    if (savedProfit) {
      setProfitInputs(JSON.parse(savedProfit))
    }
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('pricingInputs', JSON.stringify(pricingInputs))
  }, [pricingInputs])

  useEffect(() => {
    localStorage.setItem('profitInputs', JSON.stringify(profitInputs))
  }, [profitInputs])

  // Pricing Calculations
  const totalMonthlyExpenses = 
    pricingInputs.dataCost +
    pricingInputs.fuelCost +
    pricingInputs.electricityCost +
    pricingInputs.toolsCost +
    pricingInputs.miscCost

  const hourlyRate = pricingInputs.desiredMonthlyIncome / (pricingInputs.jobsPerMonth * pricingInputs.hoursPerJob)
  
  const expenseCostPerJob = totalMonthlyExpenses / pricingInputs.jobsPerMonth
  
  const basePrice = (hourlyRate * pricingInputs.hoursPerJob) + expenseCostPerJob
  
  const adjustedPrice = basePrice * (1 + pricingInputs.inflationBuffer / 100)
  
  const finalTargetPrice = adjustedPrice * (1 + pricingInputs.profitMargin / 100)
  
  const minimumSafePrice = basePrice
  const recommendedPrice = finalTargetPrice
  const premiumPrice = finalTargetPrice * 1.25

  // Profit Reality Check Calculations
  const monthlyRevenue = profitInputs.currentPrice * profitInputs.jobsPerMonth
  const realProfit = monthlyRevenue - totalMonthlyExpenses
  const isUnderpricing = realProfit < pricingInputs.desiredMonthlyIncome

  const resetAllFields = () => {
    const defaultPricing: PricingInputs = {
      desiredMonthlyIncome: 150000,
      jobsPerMonth: 4,
      hoursPerJob: 20,
      dataCost: 15000,
      fuelCost: 20000,
      electricityCost: 25000,
      toolsCost: 10000,
      miscCost: 5000,
      inflationBuffer: 15,
      profitMargin: 20,
    }
    const defaultProfit: ProfitInputs = {
      currentPrice: 50000,
      jobsPerMonth: 4,
    }
    setPricingInputs(defaultPricing)
    setProfitInputs(defaultProfit)
    localStorage.setItem('pricingInputs', JSON.stringify(defaultPricing))
    localStorage.setItem('profitInputs', JSON.stringify(defaultProfit))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-3">
            <Calculator className="w-10 h-10 text-naija-green mr-3" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Nigerian Pricing & Profit Calculator
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stop underpricing your services. Calculate your true worth based on Nigerian market realities.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 p-1 bg-white rounded-xl shadow-sm border border-gray-200 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('pricing')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              activeTab === 'pricing'
                ? 'bg-naija-green text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Calculator className="w-4 h-4 inline mr-2" />
            Pricing Calculator
          </button>
          <button
            onClick={() => setActiveTab('profit')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              activeTab === 'profit'
                ? 'bg-naija-green text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <TrendingUp className="w-4 h-4 inline mr-2" />
            Profit Check
          </button>
        </div>

        {/* Reset Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={resetAllFields}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Reset All Fields
          </button>
        </div>

        {/* Pricing Calculator Tab */}
        {activeTab === 'pricing' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Inputs Section */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Calculator className="w-5 h-5 mr-2 text-naija-green" />
                  Income & Job Details
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="label-text flex items-center">
                      Desired Monthly Income (₦)
                      <Tooltip text="How much you want to earn each month after all expenses" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.desiredMonthlyIncome}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, desiredMonthlyIncome: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Jobs per Month
                      <Tooltip text="How many projects/jobs you plan to complete monthly" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.jobsPerMonth}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, jobsPerMonth: Number(e.target.value) })}
                      className="input-field"
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Hours per Job
                      <Tooltip text="Average hours you spend on each project" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.hoursPerJob}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, hoursPerJob: Number(e.target.value) })}
                      className="input-field"
                      min="1"
                    />
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Business Expenses</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="label-text flex items-center">
                      Data/Internet Cost (₦)
                      <Tooltip text="Monthly internet and data subscription costs" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.dataCost}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, dataCost: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Fuel/Transport Cost (₦)
                      <Tooltip text="Monthly transportation and fuel expenses" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.fuelCost}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, fuelCost: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Electricity/Generator Cost (₦)
                      <Tooltip text="Monthly power costs including NEPA bills and generator fuel" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.electricityCost}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, electricityCost: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Tools/Subscriptions (₦)
                      <Tooltip text="Software subscriptions, tools, and equipment costs" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.toolsCost}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, toolsCost: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Miscellaneous Expenses (₦)
                      <Tooltip text="Other business expenses not covered above" />
                    </label>
                    <input
                      type="number"
                      value={pricingInputs.miscCost}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, miscCost: Number(e.target.value) })}
                      className="input-field"
                      min="0"
                    />
                  </div>

                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-700">Total Monthly Expenses:</span>
                      <span className="text-lg font-bold text-naija-green">
                        {formatCurrency(totalMonthlyExpenses)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Adjustments</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="label-text flex items-center">
                      Inflation Buffer: {pricingInputs.inflationBuffer}%
                      <Tooltip text="Buffer to protect against rising costs in Nigeria" />
                    </label>
                    <input
                      type="range"
                      value={pricingInputs.inflationBuffer}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, inflationBuffer: Number(e.target.value) })}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-naija-green"
                      min="0"
                      max="50"
                      step="5"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0%</span>
                      <span>50%</span>
                    </div>
                  </div>

                  <div>
                    <label className="label-text flex items-center">
                      Desired Profit Margin: {pricingInputs.profitMargin}%
                      <Tooltip text="Additional profit on top of your income goal" />
                    </label>
                    <input
                      type="range"
                      value={pricingInputs.profitMargin}
                      onChange={(e) => setPricingInputs({ ...pricingInputs, profitMargin: Number(e.target.value) })}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-naija-green"
                      min="0"
                      max="50"
                      step="5"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0%</span>
                      <span>50%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
                <h3 className="text-sm font-semibold text-red-800 mb-2">MINIMUM SAFE PRICE</h3>
                <p className="text-4xl font-bold text-red-900 mb-2">
                  {formatCurrency(minimumSafePrice)}
                </p>
                <p className="text-sm text-red-700">
                  Never go below this. This covers your expenses and desired income only.
                </p>
              </div>

              <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <h3 className="text-sm font-semibold text-green-800 mb-2">RECOMMENDED PRICE ⭐</h3>
                <p className="text-4xl font-bold text-green-900 mb-2">
                  {formatCurrency(recommendedPrice)}
                </p>
                <p className="text-sm text-green-700">
                  This is your target price. It includes inflation buffer and profit margin.
                </p>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
                <h3 className="text-sm font-semibold text-purple-800 mb-2">PREMIUM PRICE</h3>
                <p className="text-4xl font-bold text-purple-900 mb-2">
                  {formatCurrency(premiumPrice)}
                </p>
                <p className="text-sm text-purple-700">
                  Start negotiations here. Gives you room to negotiate down to your recommended price.
                </p>
              </div>

              <div className="card bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Price Breakdown</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hourly Rate:</span>
                    <span className="font-semibold">{formatCurrency(hourlyRate)}/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Labor Cost per Job:</span>
                    <span className="font-semibold">{formatCurrency(hourlyRate * pricingInputs.hoursPerJob)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expense Cost per Job:</span>
                    <span className="font-semibold">{formatCurrency(expenseCostPerJob)}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-300 pt-2">
                    <span className="text-gray-600">Base Price:</span>
                    <span className="font-semibold">{formatCurrency(basePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">+ Inflation Buffer ({pricingInputs.inflationBuffer}%):</span>
                    <span className="font-semibold">{formatCurrency(adjustedPrice - basePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">+ Profit Margin ({pricingInputs.profitMargin}%):</span>
                    <span className="font-semibold">{formatCurrency(finalTargetPrice - adjustedPrice)}</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-naija-green pt-2">
                    <span className="text-gray-900 font-bold">Final Target Price:</span>
                    <span className="font-bold text-naija-green">{formatCurrency(finalTargetPrice)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Profit Reality Check Tab */}
        {activeTab === 'profit' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-naija-green" />
                Current Pricing Analysis
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="label-text flex items-center">
                    Current Price Charged per Job (₦)
                    <Tooltip text="What you're currently charging clients per job" />
                  </label>
                  <input
                    type="number"
                    value={profitInputs.currentPrice}
                    onChange={(e) => setProfitInputs({ ...profitInputs, currentPrice: Number(e.target.value) })}
                    className="input-field"
                    min="0"
                  />
                </div>

                <div>
                  <label className="label-text flex items-center">
                    Jobs per Month
                    <Tooltip text="How many jobs you're actually completing" />
                  </label>
                  <input
                    type="number"
                    value={profitInputs.jobsPerMonth}
                    onChange={(e) => setProfitInputs({ ...profitInputs, jobsPerMonth: Number(e.target.value) })}
                    className="input-field"
                    min="1"
                  />
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Monthly Revenue</h3>
              <p className="text-3xl font-bold text-blue-900">
                {formatCurrency(monthlyRevenue)}
              </p>
              <p className="text-sm text-blue-700 mt-2">
                {profitInputs.currentPrice.toLocaleString()} × {profitInputs.jobsPerMonth} jobs
              </p>
            </div>

            <div className="card bg-gradient-to-br from-gray-50 to-slate-50 border-gray-300">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Expenses</h3>
              <p className="text-3xl font-bold text-gray-900">
                {formatCurrency(totalMonthlyExpenses)}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                From your expense inputs in Pricing Calculator
              </p>
            </div>

            <div className={`card ${realProfit >= 0 ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' : 'bg-gradient-to-br from-red-50 to-rose-50 border-red-200'}`}>
              <h3 className={`text-lg font-bold mb-4 ${realProfit >= 0 ? 'text-green-900' : 'text-red-900'}`}>
                Real Monthly Profit
              </h3>
              <p className={`text-4xl font-bold mb-2 ${realProfit >= 0 ? 'text-green-900' : 'text-red-900'}`}>
                {formatCurrency(realProfit)}
              </p>
              <p className={`text-sm ${realProfit >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                Revenue ({formatCurrency(monthlyRevenue)}) - Expenses ({formatCurrency(totalMonthlyExpenses)})
              </p>
            </div>

            {isUnderpricing && (
              <div className="card bg-yellow-50 border-yellow-400 border-2">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-yellow-900 mb-2">
                      ⚠️ You Are Underpricing!
                    </h3>
                    <p className="text-yellow-800 mb-3">
                      Your real profit ({formatCurrency(realProfit)}) is less than your desired monthly income ({formatCurrency(pricingInputs.desiredMonthlyIncome)}).
                    </p>
                    <p className="text-yellow-800 font-semibold">
                      You're losing {formatCurrency(pricingInputs.desiredMonthlyIncome - realProfit)} per month!
                    </p>
                    <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
                      <p className="text-sm text-yellow-900">
                        <strong>Recommendation:</strong> Increase your price to at least <strong>{formatCurrency(recommendedPrice)}</strong> per job to meet your income goals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!isUnderpricing && realProfit >= pricingInputs.desiredMonthlyIncome && (
              <div className="card bg-green-50 border-green-400 border-2">
                <div className="flex items-start gap-3">
                  <div className="text-4xl">✅</div>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">
                      Great Job! You're Pricing Well
                    </h3>
                    <p className="text-green-800">
                      Your current pricing meets your income goals. You're earning {formatCurrency(realProfit - pricingInputs.desiredMonthlyIncome)} above your target!
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="card bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Comparison</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Your Current Price:</span>
                  <span className="font-bold text-lg">{formatCurrency(profitInputs.currentPrice)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-600">Recommended Price:</span>
                  <span className="font-bold text-lg text-naija-green">{formatCurrency(recommendedPrice)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 font-semibold">Price Difference:</span>
                  <span className={`font-bold text-lg ${profitInputs.currentPrice >= recommendedPrice ? 'text-green-600' : 'text-red-600'}`}>
                    {profitInputs.currentPrice >= recommendedPrice ? '+' : ''}{formatCurrency(profitInputs.currentPrice - recommendedPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Built for Nigerian freelancers and business owners. All calculations happen in your browser - your data never leaves your device.</p>
        </div>
      </div>
    </div>
  )
}
