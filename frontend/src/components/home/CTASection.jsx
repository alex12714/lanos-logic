import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { useBooking } from '../../context/BookingContext';
import FadeInUp from '../common/FadeInUp';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CTASection = () => {
  const { openBookingModal } = useBooking();
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const orb1Y = useTransform(scrollY, [0, 3000], [0, prefersReduced ? 0 : -60]);
  const orb2Y = useTransform(scrollY, [0, 3000], [0, prefersReduced ? 0 : -40]);

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#0d0d18] to-[#0a0a12]" />

      {/* Parallax Orbs */}
      <motion.div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        style={{ y: orb1Y }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"
        style={{ y: orb2Y }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeInUp>
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 text-sm font-medium">30 minutes, no obligation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            See What AI Can Run in Your Practice
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Walk us through one workflow. In 30 minutes we will show you where AI can
            take over, what a 4-week production pilot would deliver, and what it
            costs. No hard sell, just a plan.
          </p>

          <motion.div
            whileHover={prefersReduced ? {} : { scale: 1.04 }}
            whileTap={prefersReduced ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="inline-block"
          >
            <Button
              size="lg"
              onClick={openBookingModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold rounded-full px-10 h-16 gap-3 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 text-lg"
            >
              Book a 30-minute workflow review
              <ArrowRight className="w-6 h-6" />
            </Button>
          </motion.div>

          <p className="text-gray-500 text-sm mt-6">
            Fixed-price quote · Production pilot in 4 weeks · You own the keys
          </p>
        </FadeInUp>
      </div>
    </section>
  );
};

export default CTASection;
