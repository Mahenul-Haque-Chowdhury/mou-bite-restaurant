import React from 'react';
import Hero from '../components/Hero';
import MenuSection from '../components/MenuSection';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Commitment from '../components/Commitment';
import ReservationForm from '../components/ReservationForm';

export default function Home() {
  return (
    <>
      <Hero />
      <Commitment />
      <MenuSection />
      <Services />
      <Testimonials />
      <ReservationForm />
    </>
  );
}
