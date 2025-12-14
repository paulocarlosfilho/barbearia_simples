import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Differentials } from './components/Differentials';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { supabase } from './lib/supabase';

function App() {
  const [isSystemActive, setIsSystemActive] = useState(false);

  // Booking State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Check if barbershop owner has active subscription
  useEffect(() => {
    checkSubscription();
  }, []);

  const checkSubscription = async () => {
    if (!supabase) {
      console.log('❌ Supabase not configured - system inactive');
      setIsSystemActive(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('is_paid', true)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error) {
        console.log('❌ No active subscription found (error):', error.message);
        setIsSystemActive(false);
        return;
      }

      if (data) {
        // Check if subscription is within 30 days
        const subscriptionDate = new Date(data.created_at);
        const now = new Date();
        const daysSinceSubscription = Math.floor((now.getTime() - subscriptionDate.getTime()) / (1000 * 60 * 60 * 24));

        if (daysSinceSubscription <= 30) {
          console.log(`✅ Active subscription found - ${30 - daysSinceSubscription} days remaining`);
          setIsSystemActive(true);
        } else {
          console.log(`❌ Subscription expired (${daysSinceSubscription} days old) - needs renewal`);
          setIsSystemActive(false);
        }
      } else {
        console.log('❌ No active subscription found');
        setIsSystemActive(false);
      }
    } catch (err) {
      console.log('❌ Error checking subscription:', err);
      setIsSystemActive(false);
    }
  };

  const handleOpenBooking = (service: string) => {
    if (!isSystemActive) {
      alert('Sistema de agendamento temporariamente indisponível. Entre em contato conosco.');
      return;
    }
    setSelectedService(service);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setSelectedService('');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-800">
      <Header />
      <main>
        <Hero />
        <Services
          onBook={handleOpenBooking}
          isSystemActive={isSystemActive}
        />
        <Differentials />
        <Gallery />
      </main>
      <Footer />

      {/* Booking Modal (Global) */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        serviceTitle={selectedService}
      />
    </div>
  );
}

export default App;