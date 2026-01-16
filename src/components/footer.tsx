'use client'

import {
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  TiktokLogo,
  WhatsappLogo,
} from 'phosphor-react';

export function Footer() {
  return (
    <footer className='bg-gray-800 h-[30vh] w-full flex flex-col items-center justify-between py-7 px-5 md:px-12' >
      <section className='w-full flex flex-col md:flex-row items-center justify-between' >
        <img
          src="/logo.png"
          alt="Logo"
          className='h-12 w-auto hover:scale-110 transition-all'
        />

        <div className='flex items-center justify-center mt-4 md:mt-0 gap-5' >
          <WhatsappLogo
            size={ 40 }
            weight='bold'
            className='p-2 rounded-full border border-blue hover:bg-blue hover:border-none hover:scale-105 transition-all'
          />
          <InstagramLogo
            size={ 40 }
            weight='bold'
            className='p-2 rounded-full border border-blue hover:bg-blue hover:border-none hover:scale-110 transition-all'
          />
          <FacebookLogo
            size={ 40 }
            weight='bold'
            className='p-2 rounded-full border border-blue hover:bg-blue hover:border-none hover:scale-110 transition-all'
          />
          <LinkedinLogo
            size={ 40 }
            weight='bold'
            className='p-2 rounded-full border border-blue hover:bg-blue hover:border-none hover:scale-110 transition-all'
          />
          <TiktokLogo
            size={ 40 }
            weight='bold'
            className='p-2 rounded-full border border-blue hover:bg-blue hover:border-none hover:scale-110 transition-all'
          />
        </div>

      </section>

      <section className='flex flex-col md:flex-row  items-center justify-between w-full' >
        <p>
          © All Rights Reserved
        </p>

        <div className='flex items-center justify-center gap-4' >
          <p className='underline hover:scale-105 ' >
            Privacy Policy
          </p>
          <p className='underline hover:scale-105 ' >
            Terms of Service
          </p>
          <p className='underline hover:scale-105 ' >
            Cookie Settings
          </p>
        </div>
      </section>
    </footer>
  )
}