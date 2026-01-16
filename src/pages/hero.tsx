'use client'

import { motion } from 'motion/react'

export function HeroPage( { id }: { id: string } ) {
  return (
    <motion.nav
      id={ id }
      className='h-screen w-full flex items-center justify-center bg-linear-to-tl from-transparent to-gray-900'
      initial={{ opacity: 0, y: -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .7, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <section className='h-full flex flex-col md:flex-row gap-20 px-12 items-center justify-center' >

         <div className='flex flex-col gap-5 items-center text-center md:w-1/2' >
            <h1 className='text-4xl md:text-5xl font-semibold w-full' >
              Smarter money decisions, <br /> powered by <span className='text-blue' > AI </span>
            </h1>
            <p className='text-blue text-lg md:text-xl font-light' >
              We use artificial intelligence to analyze your finances, predict trends, and help you make better financial decisions.
            </p>

            <ul className='h-32 flex gap-10 list-none'>
              <li className='flex flex-col gap-1 items-center justify-center' >
                <p className='text-2xl md:text-4xl font-semibold text-blue' >
                  +5
                </p>
                <p>
                  years of experience
                </p>
              </li>

              <li className='flex flex-col gap-1 items-center justify-center' >
                <p className='text-2xl md:text-4xl font-semibold text-blue' >
                  +1M
                </p>
                <p>
                  customers helped
                </p>
              </li>

              <li className='flex flex-col gap-1 items-center justify-center' >
                <p className='text-2xl md:text-4xl font-semibold text-blue' >
                  50+
                </p>
                <p>
                  countries supported
                </p>
              </li>

            </ul>
         </div>

         <div className='hidden md:flex bg-blue rounded-full p-2 justify-center items-center md:h-3/4 md:w-1/2' >
            <img
              src='/illustration.png'
              alt='Illustration'
              className='h-[90%] w-[90%] object-contain'
            />
         </div>
      </section>
    </motion.nav>
  )
}