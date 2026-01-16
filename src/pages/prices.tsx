'use client'

import { Check } from 'phosphor-react'
import { motion } from 'motion/react'

import { Button } from '@/components/button'

const plans = [
  {
    title: 'Basic',
    description: 'A basic plan with the best of Cashly',
    price: '$15',
    pros: [
      'Automated expense tracking',
      'Basic AI categorization',
      'Monthly budget planning',
      'Standard email support'
    ]
  },
  {
    title: 'Professional',
    description: 'Advanced AI insights to maximize your wealth',
    price: '$45',
    pros: [
      'Predictive cash flow analysis',
      'Unlimited AI Assistant access',
      'Investment portfolio tracking',
      'Smart savings goals'
    ]
  },
  {
    title: 'Enterprise',
    description: 'Complete financial control for high-scale needs',
    price: '$99',
    pros: [
      'Multi-user access & roles',
      'API access for integrations',
      'Advanced fraud detection',
      '24/7 Dedicated priority support'
    ]
  }
]


export function PricesPage( { id }: { id: string } ) {
  return (
    <nav
      id={ id }
      className='min-h-screen w-full bg-gray-950 px-2 md:px-12 py-20 flex flex-col items-center justify-between pt-28'
    >
      <div className='flex flex-col gap-2 mb-7 md:mb-0 w-full text-center' >
        <p className='text-blue text-xl w-full' >
          Prices
        </p>
        <h1 className='text-4xl font-semibold w-full' >
          Find the best plan for you
        </h1>
      </div>

      <section className='h-full flex flex-col md:flex-row items-center justify-center gap-4 mt-10' >
        { plans.map( ( plan ) => {
          let style
          let titleStyle

          if ( plan.title === 'Basic' ) {
            style = 'bg-linear-to-t from-blue-900 to-blue '
            titleStyle = 'text-blue-500 bg-white'
          }
          if ( plan.title === 'Professional' ) {
            style = 'bg-linear-to-t from-gray-900 to-blue-950 to-90%'
            titleStyle = 'text-purple-700 bg-purple-200'
          }
          if ( plan.title === 'Enterprise' ) {
            style = 'bg-linear-to-t from-blue-900 to-purple-900 from-50%'
            titleStyle = 'text-blue-950 bg-blue-200'
          }

          return (
            <motion.div
              key={ plan.title }
              className={`flex flex-col items-center justify-start gap-7 h-full rounded-xl p-4 py-7 w-full ${ style }`}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <h1 className={`font-semibold text-xl px-4 p-1 rounded-full ${ titleStyle } `} >
                { plan.title }
              </h1>
              <div className='flex items-end justify-center gap-2' >
                <h2 className='text-7xl' >
                  { plan.price }
                </h2>
                <p>
                  / month
                </p>
              </div>
              <p className='text-lg h-12 text-center' >
              { plan.description }
              </p>
              <div className='flex flex-col gap-3 w-full text-center' >
                { plan.pros.map( pro => (
                  <p key={ pro } className='flex gap-2' >
                    <Check size={ 22 } weight='bold' className='text-green-300' />
                    { pro }
                  </p>
                ) ) }
              </div>
              <Button className='bg-gray-950' >
                Get Started
              </Button>
            </motion.div>
          )
        } ) }
      </section>

    </nav>
  )
}