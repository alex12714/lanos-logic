import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { offers } from '../../data/mock';
import { useBooking } from '../../context/BookingContext';
import FadeInUp from '../common/FadeInUp';

const priceLabel = (o) => {
  if (o.custom) return 'Custom quote';
  if (o.price == null) return 'Fixed price after your workflow review';
  return `Starting at $${o.price.toLocaleString('en-US')}${o.monthly ? '/mo' : ''}`;
};

const OffersSection = () => {
  const { openBookingModal } = useBooking();

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a12]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Clear Offers, Clear Prices
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Start with a packaged build, or go further with a custom platform. Every
            price is fixed before we start.
          </p>
        </FadeInUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {offers.map((o) => (
            <div
              key={o.title}
              className="flex flex-col bg-gradient-to-br from-[#1a1a2e]/50 to-[#16162a]/50 border border-white/5 rounded-2xl p-6 hover:border-amber-500/20 transition-all duration-500"
            >
              <h3 className="text-lg font-bold text-white mb-2">{o.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{o.description}</p>
              <p className="text-amber-400 font-semibold">{priceLabel(o)}</p>
            </div>
          ))}
        </div>
        <FadeInUp className="text-center">
          <Button
            size="lg"
            onClick={openBookingModal}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold rounded-full px-8 h-14 gap-2 shadow-lg shadow-amber-500/25"
          >
            Book a 30-minute workflow review
            <ArrowRight className="w-5 h-5" />
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
};

export default OffersSection;
