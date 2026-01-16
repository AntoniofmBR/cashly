'use client'

import { Card } from '@/components/card';

import { ChartBar, Money, Robot } from 'phosphor-react'

export function ServicesPage( { id }: { id: string } ) {
  return (
    <nav
      id={ id }
      className='min-h-screen bg-gray-950 px-2 md:px-12 py-20 flex flex-col items-center justify-center pt-28'
    >
      <div className='flex flex-col gap-2 mb-7 w-full text-center md:text-start' >
        <p className='text-blue text-xl w-full' >
          Services
        </p>
        <h1 className='text-4xl font-semibold w-full' >
          What we can do for you?
        </h1>
      </div>


      <section className='flex flex-col md:flex-row items-center justify-center gap-4 w-full' >
        <Card
          title='Expense Management and Control'
          description='Automatically categorize and track every transaction in real-time, eliminating manual entry to give you full visibility over your spending'
          icon={ ChartBar }
        />
        <Card
          title='Predictive Analytics and Insights'
          description='Leverage AI to forecast your future cash flow and detect spending anomalies, helping you make smarter decisions before issues arise'
          icon={ Money }
        />
        <Card
          title='Virtual Assistant (Chatbot Interface)'
          description='Chat with your personal AI CFO to get instant answers about your budget and personalized financial advice whenever you need it.'
          icon={ Robot }
        />
      </section>

      <div />
    </nav>
  )
}