import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { useBooking } from '../../context/BookingContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const spring = { type: 'spring', stiffness: 55, damping: 18, mass: 0.8 };

const HeroSection = () => {
  const { openBookingModal, openCallbackModal, openBuildWizard } = useBooking();
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();

  const orb1Y = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : -80]);
  const orb2Y = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : -50]);
  const orb3Y = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : -110]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
  };

  const itemVariants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: spring },
      };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[#0a0a12]">
        {/* Gradient Orbs with parallax */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
          style={{ y: orb1Y }}
          animate={prefersReduced ? {} : { scale: [1, 1.08, 1], opacity: [0.2, 0.28, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"
          style={{ y: orb2Y }}
          animate={prefersReduced ? {} : { scale: [1, 1.06, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 7, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
          style={{ y: orb3Y }}
          animate={prefersReduced ? {} : { scale: [1, 1.1, 1], opacity: [0.1, 0.16, 0.1] }}
          transition={{ duration: 5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Stars/Particles — pre-generated positions */}
        <div className="absolute inset-0">
          {[
            { left: '5%', top: '10%', delay: '0s', duration: '3s' },
            { left: '15%', top: '25%', delay: '0.5s', duration: '4s' },
            { left: '25%', top: '15%', delay: '1s', duration: '3.5s' },
            { left: '35%', top: '45%', delay: '1.5s', duration: '2.5s' },
            { left: '45%', top: '8%', delay: '2s', duration: '4.5s' },
            { left: '55%', top: '35%', delay: '0.3s', duration: '3.2s' },
            { left: '65%', top: '55%', delay: '0.8s', duration: '2.8s' },
            { left: '75%', top: '20%', delay: '1.2s', duration: '3.8s' },
            { left: '85%', top: '40%', delay: '1.8s', duration: '4.2s' },
            { left: '95%', top: '12%', delay: '2.5s', duration: '3s' },
            { left: '10%', top: '60%', delay: '0.2s', duration: '3.3s' },
            { left: '20%', top: '75%', delay: '0.7s', duration: '4.1s' },
            { left: '30%', top: '85%', delay: '1.3s', duration: '2.9s' },
            { left: '40%', top: '70%', delay: '1.9s', duration: '3.7s' },
            { left: '50%', top: '90%', delay: '2.2s', duration: '4.3s' },
            { left: '60%', top: '80%', delay: '0.4s', duration: '3.1s' },
            { left: '70%', top: '65%', delay: '1.1s', duration: '2.7s' },
            { left: '80%', top: '78%', delay: '1.6s', duration: '3.9s' },
            { left: '90%', top: '88%', delay: '2.1s', duration: '4.4s' },
            { left: '8%', top: '30%', delay: '0.6s', duration: '3.4s' },
          ].map((star, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-twinkle"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          className="text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Heading */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
            variants={itemVariants}
          >
            <span className="text-white">AI that runs your business, </span>
            <br />
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              not just your chat window.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="page-intro text-gray-400 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            We build AI into your business processes, where it runs whole functions
            end to end: intake, onboarding, scheduling, documents, finance operations,
            sales follow-up and support. It acts in your systems, hands exceptions to
            your team and logs every step. Fixed-price projects, secure by design, live
            in 2–6 weeks.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            variants={itemVariants}
          >
            <Button
              size="lg"
              onClick={openBookingModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold rounded-full px-8 h-14 gap-2 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transform hover:scale-105 transition-all duration-300"
            >
              Get Your Free AI Process Audit
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={openCallbackModal}
              className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400 rounded-full px-8 h-14 gap-2 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Request Call Back
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={openBuildWizard}
              className="border-white/20 text-white hover:bg-white/5 rounded-full px-8 h-14 transition-all duration-300"
            >
              What Do You Want to Build?
            </Button>
          </motion.div>

          {/* Reassurance microline */}
          <motion.p
            className="text-gray-500 text-sm pt-5"
            variants={itemVariants}
          >
            Free audit · Fixed-price quote · We build until you’re satisfied
          </motion.p>

          {/* Proof / trust bar */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto pt-12"
            variants={itemVariants}
          >
            {[
              { value: '100+', label: 'Clients served' },
              { value: '500+', label: 'Automations built' },
              { value: '2M+', label: 'Hours saved' },
              { value: '99%', label: 'Client satisfaction' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a12] to-transparent" />
    </section>
  );
};

export default HeroSection;
