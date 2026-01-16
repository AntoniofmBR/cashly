'use client'

import { ComponentType } from 'react'
import { ArrowRight, IconProps } from 'phosphor-react'
import { motion } from 'motion/react'

import { Button } from '@/components/button'

type CardProps = {
  title: string,
  description: string,
  icon: ComponentType<IconProps>
}

export function Card( { title, description, icon: Icon }: CardProps ) {
  return (
    <motion.section
      className='bg-blue text-center rounded-xl px-4 py-7 md:px-12 md:py-20 max-h-120 w-full flex flex-col items-center justify-center gap-2 '
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .7, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <Icon size={ 42 } weight='bold' />

      <h1 className='font-semibold text-3xl' >
        { title }
      </h1>
      
      <p>
        { description }
      </p>

      <Button className='bg-gray-950 flex gap-2 mt-12 w-fit' >
        Explore
        <ArrowRight size={ 22 } weight='bold' />
      </Button>

    </motion.section>
  )
}