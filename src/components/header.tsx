import { Button } from '@/components/button';

export function Header() {
  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur w-full flex flex-col md:flex-row gap-7 md:gap-0 px-5 md:px-12 py-4 justify-between items-center' >
      <img
        src="/logo.png"
        alt="Logo"
        className='h-12 w-auto hover:scale-110 transition-all'
      />

      <div className='hidden md:flex items-center justify-center gap-7 font-semibold' >
        <a
          className='hover:scale-110 hover:text-blue transition-all'
          href='#home'
        >
          Home
        </a>
        <a
          className='hover:scale-110 hover:text-blue transition-all'
          href='#about'
        >
          About us
        </a>
        <a
          className='hover:scale-110 hover:text-blue transition-all'
          href='#services'
        >
          Services
        </a>
        <a
          className='hover:scale-110 hover:text-blue transition-all'
          href='#prices'
        >
          Prices
        </a>
        <a
          className='hover:scale-110 hover:text-blue transition-all'
          href='#contact'
        >
          Contact
        </a>
      </div>

      <Button>
        Start now
      </Button>


    </header>
  )
}