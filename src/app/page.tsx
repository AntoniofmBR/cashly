import { HeroPage } from '@/pages/hero'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

import { AboutPage } from '@/pages/about'
import { ServicesPage } from '@/pages/services'
import { PricesPage } from '@/pages/prices'
import { ContactPage } from '@/pages/contact'

export default function Home() {
  return (
    <>
      <Header />
      <HeroPage id='home' />
      <AboutPage id='about' />
      <ServicesPage id='services' />
      <PricesPage id='prices' />
      <ContactPage id='contact' />
      <Footer />
    </>
  )
}