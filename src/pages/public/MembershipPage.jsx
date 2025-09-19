import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Check, Star } from 'lucide-react'

const MembershipPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Membership',
      price: 300,
      period: 'year',
      features: [
        'Access to training sessions',
        'Club newsletter',
        'Basic equipment rental',
        'Social events access'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard Membership',
      price: 500,
      period: 'year',
      features: [
        'All Basic features',
        'Priority booking for sessions',
        'Free equipment rental',
        'Tournament participation',
        'Personal locker',
        'Nutrition consultation'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Membership',
      price: 800,
      period: 'year',
      features: [
        'All Standard features',
        'Personal training sessions',
        'Advanced analytics',
        'Guest privileges',
        'Exclusive events',
        'Professional gear discount'
      ],
      popular: false
    }
  ]

  const requirements = [
    'Must be 16 years or older (youth programs available)',
    'Complete health and safety waiver',
    'Provide emergency contact information',
    'Agree to club rules and code of conduct',
    'Pay annual membership fee'
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Join Our Club</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the membership plan that fits your needs and start your nohejbal journey with us today.
            </p>
          </div>

          {/* Membership Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                className={`relative card cursor-pointer transition-all duration-200 ${
                  selectedPlan === plan.id ? 'ring-2 ring-primary' : ''
                } ${plan.popular ? 'border-primary border-2' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                      <Star size={14} className="mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-primary mb-1">
                    {plan.price} CZK
                  </div>
                  <div className="text-gray-600">per {plan.period}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check size={16} className="text-accent mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 rounded-md font-medium transition-colors duration-200 ${
                    selectedPlan === plan.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
          </div>

          {/* Requirements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Membership Requirements</h2>
              <ul className="space-y-3">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <Check size={16} className="text-accent mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">What You Get</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Professional Training:</strong> Access to expert coaches and structured training programs designed to improve your skills.
                </p>
                <p>
                  <strong>Community:</strong> Join a passionate group of nohejbal enthusiasts and build lasting friendships.
                </p>
                <p>
                  <strong>Facilities:</strong> Use our modern facilities and equipment for the best training experience.
                </p>
                <p>
                  <strong>Competition:</strong> Participate in tournaments and league matches to test your skills.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-primary text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
            <p className="text-xl mb-8 opacity-90">
              Start your membership application today and become part of our nohejbal family.
            </p>
            <Link 
              to="/register" 
              className="inline-block bg-white text-primary px-8 py-4 rounded-md font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Apply for Membership
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default MembershipPage