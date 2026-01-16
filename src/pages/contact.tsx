'use client'

import { motion } from 'motion/react';

import { Input } from '@/components/input';

export function ContactPage( { id }: { id: string } ) {
  return (
    <nav
      id={ id }
      className='bg-gray-950 h-[80vh] w-full flex items-center justify-center px-2 md:p-12'
    >

      <motion.section
        className='bg-linear-to-r from-blue-600 to-blue-800 from-10% w-full h-2/4 rounded-xl flex flex-col items-center justify-center'
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <h1 className='text-2xl md:text-4xl font-semibold w-full text-center ' >
          Don't waste time, take control of your finances today!
        </h1>
        <p className='text-sm md:text-lg text-center w-full md:w-1/2 mb-7' >
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit ducimus autem exercitationem, commodi placeat recusandae,
        </p>
        <Input />
      </motion.section>
    </nav>
  )
}