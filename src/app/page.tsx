"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Users, Star, MapPin, Clock, Shield, Zap, Sparkles, ChevronLeft, ChevronRight, Quote, Crown, Lightbulb, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout";
import { cn } from "@/lib/utils";



const testimonials = [
  {
    id: 1,
    name: "Elias Hankach",
    title: "Member of Parliament",
    quote: "Human resources are what truly make Lebanon different.",
    image: "/photos/eliasHankach.png",
  },
  {
    id: 2,
    name: "TapeIt Founders",
    title: "Startup Founders",
    quote: "Early-stage is all about listening to your customers.",
    image: "/photos/tapeit.png",
  },
  {
    id: 3,
    name: "H.E. Charles G. Hage",
    title: "Minister of Telecommunications",
    quote: "The future belongs to those who innovate together.",
    image: "/photos/charlesHage.png",
  },
];

const attendeeFeedback = [
  {
    id: 1,
    name: "Sarah M.",
    role: "Tech Founder",
    feedback: "The quality of connections here is unmatched. Every conversation leads somewhere meaningful.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ahmad K.",
    role: "Marketing Director",
    feedback: "Finally, networking that doesn't feel forced. The curation shows in every detail.",
    rating: 5,
  },
  {
    id: 3,
    name: "Maya L.",
    role: "Investment Manager",
    feedback: "These aren't just events, they're experiences. The ROI on my time here has been incredible.",
    rating: 5,
  },
  {
    id: 4,
    name: "Rami S.",
    role: "Creative Director",
    feedback: "From wellness sessions to business strategy, NextMeetup brings together all aspects of growth.",
    rating: 5,
  },
  {
    id: 5,
    name: "Nour T.",
    role: "Healthcare Entrepreneur",
    feedback: "The exclusivity isn't just marketing—you can feel the difference in room energy and conversations.",
    rating: 5,
  },
];

const scrollToSection = (sectionId: string) => {
  const element = document.querySelector(sectionId);
  if (element) {
    const headerOffset = 80; // Account for fixed header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
};

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [eventStatus, setEventStatus] = useState<'upcoming' | 'live' | 'passed'>('upcoming');
  const [currentFeedback, setCurrentFeedback] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    role: ''
  });

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000); // Change every 6 seconds

    return () => clearInterval(interval);
  }, [currentTestimonial, isAutoPlaying]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsAutoPlaying(false); // Pause auto-play during interaction
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextTestimonial();
    } else if (distance < -minSwipeDistance) {
      prevTestimonial();
    }
    
    // Resume auto-play after 3 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 3000);
  };

  const handleNavClick = (callback: () => void) => {
    setIsAutoPlaying(false);
    callback();
    // Resume auto-play after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Countdown timer for next event
  useEffect(() => {
    // Target date: Friday, September 5, 2025, 7:00 PM Beirut time
    const eventStartDate = new Date('2025-09-05T19:00:00+03:00').getTime();
    // Event ends at midnight (technically next day 00:00)
    const eventEndDate = new Date('2025-09-06T00:00:00+03:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      
      if (now < eventStartDate) {
        // Event hasn't started yet - show countdown
        setEventStatus('upcoming');
        const difference = eventStartDate - now;
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else if (now >= eventStartDate && now < eventEndDate) {
        // Event is currently live
        setEventStatus('live');
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        // Event has passed
        setEventStatus('passed');
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-advance feedback carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeedback((prev) => (prev + 1) % attendeeFeedback.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    // You can integrate with your backend or WhatsApp funnel here
  };

  return (
    <>
      {/* Hero Section */}
      <Section id="home" variant="hero" className="relative overflow-hidden min-h-screen flex items-center">
        {/* Background Video - Cinematic Treatment */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          poster="/videos/hero-poster-vertical.jpg"
        >
          <source src="/videos/hero-video-smaller.mp4" type="video/mp4" />
        </video>
        
        {/* Premium Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04A9EE]/5 via-transparent to-[#0027A3]/10" />
        
        {/* Cinematic Vignette Effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />
        
        {/* Premium Ambient Elements */}
        <div className="absolute inset-0 opacity-30">
          {/* Floating light particles */}
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              y: [0, 15, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#0027A3]/15 to-[#04A9EE]/15 rounded-full blur-3xl"
          />
          
          {/* Additional premium lighting */}
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
            className="absolute top-1/2 right-1/3 w-80 h-80 bg-gradient-to-r from-yellow-400/10 to-[#04A9EE]/10 rounded-full blur-3xl"
          />
        </div>
        
        <div className="relative z-10 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block text-white mb-2">Ambitious People.</span>
              <span className="block text-white mb-2">Real Rooms.</span>
              <span className="block bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent">
                Useful Connections.
              </span>
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Lebanon's premium community for founders, creators, and ambitious professionals. 
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            {/* Primary CTA - Join the Club (Gold/Glowing) */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <Button 
                onClick={() => scrollToSection("#community")}
                size="lg" 
                className="relative bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-300 hover:to-yellow-500 text-black font-bold px-10 py-6 text-xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300 overflow-hidden"
              >
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                
                {/* Animated shimmer */}
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
                
                <span className="relative z-10 flex items-center">
                  Join the Club
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="ml-3"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </motion.div>
                </span>
              </Button>
            </motion.div>

            {/* Secondary CTA - RSVP (Outlined) */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group"
            >
              <Button 
                onClick={() => scrollToSection("#next-event")}
                variant="outline" 
                size="lg" 
                className="border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 px-10 py-6 text-xl backdrop-blur-sm transition-all duration-300 font-semibold"
              >
                RSVP to Our Next Event
                <motion.div
                  className="ml-3 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* What is NextMeetup? Section */}
      <Section id="about" className="py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-8 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              What is NextMeetup?
            </motion.h2>
            
            <motion.div 
              className="text-xl md:text-2xl text-gray-300 leading-relaxed space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p>
                We're not just another networking event. We're a{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent font-semibold">
                    carefully curated
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                </span>{" "}
                community where{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent font-semibold">
                    growth-minded
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                  />
                </span>{" "}
                individuals connect, learn, and collaborate.
              </p>
              
              <p>
                From tactical marketing sessions to wellness + business experiences, every meetup is designed to create{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent font-semibold">
                    real value
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                  />
                </span>
                .
              </p>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group">
              {/* Background Image */}
              <Image
                src="/photos/whatIsNextMeetup.png"
                alt="NextMeetup Community Experience"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              
              {/* Sophisticated Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#04A9EE]/10 via-transparent to-[#0027A3]/15 opacity-80" />
              
              {/* Animated Light Effects */}
              <motion.div
                animate={{ 
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-r from-[#04A9EE]/40 to-[#0027A3]/40 rounded-full blur-2xl"
              />
              
              <motion.div
                animate={{ 
                  opacity: [0.2, 0.5, 0.2],
                  scale: [1.2, 1, 1.2]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
                className="absolute bottom-8 left-8 w-32 h-32 bg-gradient-to-r from-[#0027A3]/30 to-[#04A9EE]/30 rounded-full blur-3xl"
              />
              
              {/* Premium Border with Glow */}
              <div className="absolute inset-0 rounded-2xl border-2 border-gradient-to-r from-[#04A9EE]/40 via-white/20 to-[#0027A3]/40" />
              <motion.div
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl border border-white/30 shadow-[0_0_30px_rgba(4,169,238,0.3)]"
              />
            </div>
            
            {/* Floating Decorative Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-full opacity-80 blur-sm"
            />
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-r from-[#0027A3] to-[#04A9EE] rounded-full opacity-60 blur-md"
            />
            
            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -top-6 -left-6 bg-black/80 backdrop-blur-sm border border-white/10 rounded-xl p-4"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent">
                500+
              </div>
              <div className="text-xs text-gray-400">Members</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="absolute -bottom-6 -right-6 bg-black/80 backdrop-blur-sm border border-white/10 rounded-xl p-4"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-xs text-gray-400">Events</div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* Why Join - Value Proposition */}
      <Section className="py-24 md:py-32">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why the <span className="bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent">Boldest</span> in Lebanon Choose NextMeetup
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From ministers to founders, our members come for three things:
          </motion.p>
          <motion.p 
            className="text-lg text-gray-400 max-w-2xl mx-auto mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Trusted by 500+ members including startup founders, VCs, and industry leaders.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Curated Access */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative"
          >
            <div className="bg-gradient-to-br from-gray-900/80 to-black/90 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 group-hover:border-[#04A9EE]/30 group-hover:shadow-2xl group-hover:shadow-[#04A9EE]/10">
              {/* Floating icon */}
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-2xl flex items-center justify-center mb-6 mx-auto"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Crown className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                High-Caliber Rooms
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                Our events bring together ministers, startup founders, and top professionals — people you wouldn't normally meet in the same room.
              </p>
              
              {/* Hover Stats Overlay */}
              <motion.div 
                className="absolute inset-0 bg-black/95 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent mb-2">
                    500+
                  </div>
                  <div className="text-gray-300 text-sm">Members</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent mb-2 mt-4">
                    50+
                  </div>
                  <div className="text-gray-300 text-sm">Events</div>
                </div>
              </motion.div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04A9EE]/5 to-[#0027A3]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>

          {/* Tactical Learning */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative"
          >
            <div className="bg-gradient-to-br from-gray-900/80 to-black/90 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 group-hover:border-[#04A9EE]/30 group-hover:shadow-2xl group-hover:shadow-[#04A9EE]/10">
              {/* Floating icon */}
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-2xl flex items-center justify-center mb-6 mx-auto"
                whileHover={{ rotate: -5, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Lightbulb className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                Real Playbooks, Not Theory
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                From scaling Meta ads to building funnels, we share what's working right now in Lebanon and abroad.
              </p>
              
              {/* Hover Testimonial Overlay */}
              <motion.div 
                className="absolute inset-0 bg-black/95 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm p-6"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="text-center">
                  <Quote className="w-8 h-8 text-[#04A9EE] mx-auto mb-3" />
                  <p className="text-gray-300 text-sm italic leading-relaxed">
                    "The insights shared here literally 10x'd our ad performance. No theory — just what works."
                  </p>
                  <p className="text-[#04A9EE] text-xs mt-2 font-medium">— TapeIt Founder</p>
                </div>
              </motion.div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04A9EE]/5 to-[#0027A3]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>

          {/* Unique Experiences */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative"
          >
            <div className="bg-gradient-to-br from-gray-900/80 to-black/90 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 group-hover:border-[#04A9EE]/30 group-hover:shadow-2xl group-hover:shadow-[#04A9EE]/10">
              {/* Floating icon */}
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-2xl flex items-center justify-center mb-6 mx-auto"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Dumbbell className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                Business Meets Lifestyle
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed text-center mb-6">
                Workshops, wellness sessions, and sports collabs — we create settings where deals feel natural.
              </p>
              
              {/* Hover Experience Overlay */}
              <motion.div 
                className="absolute inset-0 bg-black/95 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm p-6"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="text-center">
                  <div className="flex justify-center space-x-2 mb-3">
                    <div className="w-2 h-2 bg-[#04A9EE] rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-[#0027A3] rounded-full animate-pulse delay-100"></div>
                    <div className="w-2 h-2 bg-[#04A9EE] rounded-full animate-pulse delay-200"></div>
                  </div>
                  <p className="text-gray-300 text-sm font-medium">
                    Next: Sports × Wellness × Networking
                  </p>
                  <p className="text-[#04A9EE] text-xs mt-2">📍 The Racket Concept, Beirut</p>
                </div>
              </motion.div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04A9EE]/5 to-[#0027A3]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        </div>

        {/* Integrated CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-20"
        >
          <motion.p 
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            This isn't for everyone — but if you think you belong in the room,{" "}
            <span className="bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent font-semibold">
              apply now.
            </span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.0 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group inline-block"
          >
            <Button 
              onClick={() => scrollToSection("#community")}
              size="lg" 
              className="relative bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-300 hover:to-yellow-500 text-black font-bold px-12 py-6 text-xl shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300 overflow-hidden"
            >
              {/* Glowing effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              
              <span className="relative z-10 flex items-center">
                Join the Club
                <ArrowRight className="w-6 h-6 ml-3" />
              </span>
            </Button>
          </motion.div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Featured Voices - Social Proof */}
      <Section variant="accent" className="py-24 md:py-32 overflow-hidden">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Voices
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Insights from Lebanon's most influential leaders and innovators
          </motion.p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Horizontal Slider Container */}
          <div className="relative">
            {/* Gradient overlays for smooth edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none" />
            
            {/* Slider Track */}
            <div 
              className="overflow-hidden cursor-grab active:cursor-grabbing"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <motion.div
                key={currentTestimonial}
                initial={{ x: '100%' }}
                animate={{ x: '0%' }}
                exit={{ x: '-100%' }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                className="flex"
              >
                {/* Current Testimonial */}
                <div className="w-full flex-shrink-0 px-8">
                  <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                    {/* Quote Section */}
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="relative"
              >
                      {/* Quote Icon Background */}
                <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="absolute -top-8 -left-8 opacity-10"
                      >
                        <Quote className="w-32 h-32 text-[#04A9EE]" />
                </motion.div>

                      {/* Main Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8"
                >
                        <span className="text-[#04A9EE] text-6xl leading-none">"</span>
                        {testimonials[currentTestimonial].quote}
                        <span className="text-[#04A9EE] text-6xl leading-none">"</span>
                </motion.blockquote>

                      {/* Quote Attribution */}
                <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex items-center space-x-4"
                      >
                        <div className="w-1 h-12 bg-gradient-to-b from-[#04A9EE] to-[#0027A3] rounded-full" />
                        <div>
                          <div className="text-xl font-bold text-white mb-1">
                            {testimonials[currentTestimonial].name}
                        </div>
                          <div className="text-[#04A9EE] font-medium text-lg">
                            {testimonials[currentTestimonial].title}
                      </div>
                    </div>
                      </motion.div>
                    </motion.div>

                    {/* Profile Image Section */}
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="flex justify-center lg:justify-end"
                    >
                      <div className="relative group">
                        {/* Main Profile Image */}
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                          className="relative w-80 h-80 rounded-full overflow-hidden border-8 border-white/20 group-hover:border-[#04A9EE]/50 transition-all duration-500"
                        >
                          {/* Profile Image */}
                          <Image
                            src={testimonials[currentTestimonial].image}
                            alt={testimonials[currentTestimonial].name}
                            fill
                            className="object-cover scale-110 group-hover:scale-115 transition-all duration-500"
                            sizes="320px"
                          />

                          {/* Color overlay that appears on hover */}
                          <div className="absolute inset-0 bg-gradient-to-br from-[#04A9EE]/20 to-[#0027A3]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </motion.div>

                        {/* Glow effects */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04A9EE]/30 to-[#0027A3]/30 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 scale-110" />
                        
                        {/* Floating elements */}
                        <motion.div
                          animate={{ 
                            y: [0, -10, 0],
                            rotate: [0, 5, 0]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-full opacity-60"
                        />
                        <motion.div
                          animate={{ 
                            y: [0, 10, 0],
                            rotate: [0, -3, 0]
                          }}
                          transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                          }}
                          className="absolute -bottom-6 -left-6 w-6 h-6 bg-gradient-to-r from-[#0027A3] to-[#04A9EE] rounded-full opacity-40"
                        />
                    </div>
                    </motion.div>
                    </div>
                  </div>
                </motion.div>
            </div>
          </div>

          {/* Enhanced Navigation Controls */}
          <div className="flex items-center justify-center space-x-8 mt-16">
            {/* Previous Button */}
            <motion.button
              onClick={() => handleNavClick(prevTestimonial)}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-14 h-14 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:border-[#04A9EE]/50 transition-all duration-300 shadow-lg hover:shadow-[#04A9EE]/20"
            >
              <ChevronLeft className="w-6 h-6 transition-transform duration-300 group-hover:-translate-x-0.5" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>

            {/* Enhanced Dots Indicator */}
            <div className="flex space-x-4">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleNavClick(() => setCurrentTestimonial(index))}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'w-12 h-4 rounded-full bg-gradient-to-r from-[#04A9EE] to-[#0027A3]'
                      : 'w-4 h-4 rounded-full bg-white/30 hover:bg-white/50'
                  }`}
                >
                  {index === currentTestimonial && (
                    <motion.div
                      layoutId="activeSlider"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04A9EE] to-[#0027A3] shadow-lg shadow-[#04A9EE]/30"
                    />
                  )}
                  {/* Auto-play progress indicator */}
                  {index === currentTestimonial && isAutoPlaying && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6, ease: "linear" }}
                      className="absolute inset-0 rounded-full bg-white/20 origin-left"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={() => handleNavClick(nextTestimonial)}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-14 h-14 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:border-[#04A9EE]/50 transition-all duration-300 shadow-lg hover:shadow-[#04A9EE]/20"
            >
              <ChevronRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          {/* Enhanced interaction hint with auto-play control */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center mt-12 space-y-4"
          >
            <motion.p 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-sm text-gray-400 font-medium"
            >
              ← Swipe or navigate to explore more voices →
            </motion.p>
            
            {/* Auto-play control */}
            <motion.button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 text-xs text-gray-500 hover:text-[#04A9EE] transition-colors duration-300"
            >
              <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                isAutoPlaying ? 'bg-[#04A9EE] animate-pulse' : 'bg-gray-600'
              }`} />
              <span>{isAutoPlaying ? 'Auto-playing' : 'Paused'} • Click to {isAutoPlaying ? 'pause' : 'resume'}</span>
            </motion.button>
          </motion.div>
        </div>
      </Section>

      {/* Next Event - Teaser Section */}
      <Section id="next-event" className="py-24 md:py-32 relative overflow-hidden">
        {/* Dark background with spotlight effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute inset-0">
          {/* Spotlight effect */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#04A9EE]/20 via-[#04A9EE]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-radial from-[#0027A3]/15 via-[#0027A3]/8 to-transparent rounded-full blur-2xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our next experience is{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#04A9EE] to-[#0027A3] bg-clip-text text-transparent">
                  already set.
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-3xl text-gray-300 font-light"
            >
              Are you ready to join?
            </motion.p>
          </motion.div>

          {/* Event Brochure Layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            
            {/* Left Side - Sports Brochure */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="group relative">
                {/* Brochure Image Container with 1344:1668 aspect ratio */}
                <motion.div
                  whileHover={{ scale: 1.02, rotateY: 2 }}
                  transition={{ duration: 0.5 }}
                  className="w-full max-w-[350px] mx-auto relative"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 group-hover:border-[#04A9EE]/40 transition-all duration-500">
                    {/* Main Brochure Image */}
                    <Image
                      src="/photos/sportsBrochure.png"
                      alt="NextMeetup Sports Event Brochure"
                      width={350}
                      height={434}
                      className="w-full h-auto object-cover"
                      sizes="350px"
                      priority
                    />
                    
                    {/* Glowing overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#04A9EE]/10 via-transparent to-[#0027A3]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>
                
                {/* Floating elements around brochure */}
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#04A9EE] to-[#0027A3] rounded-full opacity-80 blur-sm"
                />
                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-6 -left-6 w-12 h-12 bg-gradient-to-r from-[#0027A3] to-[#04A9EE] rounded-full opacity-60 blur-md"
                />
              </div>
            </motion.div>

            {/* Right Side - Event Info & Countdown */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-8 text-left"
            >
              
              {/* Event Type Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap gap-3"
              >
                <span className="px-4 py-2 bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 border border-[#04A9EE]/30 rounded-full text-[#04A9EE] font-semibold backdrop-blur-sm">
                  Sports
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 border border-[#04A9EE]/30 rounded-full text-[#04A9EE] font-semibold backdrop-blur-sm">
                  Wellness
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-[#04A9EE]/20 to-[#0027A3]/20 border border-[#04A9EE]/30 rounded-full text-[#04A9EE] font-semibold backdrop-blur-sm">
                  Networking
                </span>
              </motion.div>

              {/* Event Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3 text-xl text-white">
                  <MapPin className="w-6 h-6 text-[#04A9EE] flex-shrink-0" />
                  <span className="font-medium">The Racket Concept, Beirut</span>
                </div>
                <div className="flex items-center space-x-3 text-xl text-white">
                  <Calendar className="w-6 h-6 text-[#04A9EE] flex-shrink-0" />
                  <span className="font-medium">Friday, September 5, 7:00 PM</span>
                </div>
              </motion.div>

              {/* Event Status Display */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="bg-gradient-to-br from-white/10 via-white/5 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6"
              >
                {eventStatus === 'upcoming' && (
                  <>
                    <h3 className="text-lg font-semibold text-white mb-4">Event Starts In:</h3>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { label: 'Days', value: timeLeft.days },
                        { label: 'Hours', value: timeLeft.hours },
                        { label: 'Minutes', value: timeLeft.minutes },
                        { label: 'Seconds', value: timeLeft.seconds }
                      ].map((unit, index) => (
                        <motion.div
                          key={unit.label}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                          className="text-center"
                        >
                          <motion.div
                            key={unit.value}
                            initial={{ scale: 1.2, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="bg-gradient-to-br from-[#04A9EE]/20 to-[#0027A3]/20 border border-[#04A9EE]/30 rounded-xl p-3 mb-2"
                          >
                            <div className="text-2xl md:text-3xl font-bold text-white">
                              {unit.value.toString().padStart(2, '0')}
                            </div>
                          </motion.div>
                          <div className="text-xs text-gray-300 font-medium uppercase tracking-wider">
                            {unit.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}
                
                {eventStatus === 'live' && (
                  <div className="text-center">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.05, 1],
                        opacity: [0.8, 1, 0.8]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="mb-4"
                    >
                      <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl px-8 py-4">
                        <motion.div
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="w-3 h-3 bg-green-500 rounded-full"
                        />
                        <span className="text-2xl md:text-3xl font-bold text-green-400">
                          LIVE NOW
                        </span>
                      </div>
                    </motion.div>
                    <p className="text-gray-300 text-lg">
                      The event is currently happening!
                    </p>
                  </div>
                )}
                
                {eventStatus === 'passed' && (
                  <div className="text-center">
                    <div className="mb-4">
                      <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-gray-500/20 to-gray-600/20 border border-gray-500/30 rounded-2xl px-8 py-4">
                        <div className="w-3 h-3 bg-gray-500 rounded-full" />
                        <span className="text-2xl md:text-3xl font-bold text-gray-400">
                          EVENT PASSED
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-lg">
                      This event has ended. Stay tuned for our next experience!
                    </p>
                  </div>
                )}
              </motion.div>

              {/* RSVP Button */}
              {eventStatus !== 'passed' && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 1.6 }}
                >
                  <motion.div
                    whileHover={{ scale: eventStatus === 'upcoming' ? 1.05 : 1.02 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      size="lg" 
                      className={`w-full font-bold px-8 py-4 text-xl shadow-2xl transition-all duration-300 rounded-2xl border-2 ${
                        eventStatus === 'upcoming' 
                          ? 'bg-gradient-to-r from-[#04A9EE] to-[#0027A3] hover:from-[#04A9EE]/90 hover:to-[#0027A3]/90 text-white hover:shadow-[#04A9EE]/30 border-white/20 hover:border-white/30'
                          : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white hover:shadow-green-500/30 border-green-400/20 hover:border-green-400/30'
                      }`}
                      disabled={eventStatus === 'live'}
                    >
                      <motion.span
                        animate={eventStatus === 'upcoming' ? { 
                          textShadow: [
                            "0 0 20px rgba(4, 169, 238, 0.5)",
                            "0 0 30px rgba(4, 169, 238, 0.8)",
                            "0 0 20px rgba(4, 169, 238, 0.5)"
                          ]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {eventStatus === 'upcoming' ? 'RSVP Now' : 'Join Live Event'}
                      </motion.span>
                      <ArrowRight className="w-6 h-6 ml-3" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}

            </motion.div>
          </div>

          {/* Bottom CTA Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 2.0 }}
            className="mt-12 text-center"
          >
            {eventStatus === 'upcoming' && (
              <motion.p
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-lg text-[#04A9EE] font-semibold"
              >
                ⚡ Don't wait — experiences like this fill up fast
              </motion.p>
            )}
            
            {eventStatus === 'live' && (
              <motion.p
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-lg text-green-400 font-semibold"
              >
                🔴 Event is happening right now!
              </motion.p>
            )}
            
            {eventStatus === 'passed' && (
              <motion.p
                className="text-lg text-gray-400 font-semibold"
              >
                📅 Stay tuned for our next amazing experience
              </motion.p>
            )}
          </motion.div>

        </div>
      </Section>



      {/* Join the Club - Membership CTA */}
      <Section id="community" className="py-24 md:py-32 relative overflow-hidden">
        {/* Premium dark background with gold accents */}
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-yellow-600/10" />
        
        {/* Floating golden orbs */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-32 right-32 w-48 h-48 bg-gradient-to-r from-yellow-500/15 to-yellow-700/15 rounded-full blur-4xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Join the Club
              </span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-3xl text-gray-300 font-light mb-4"
            >
              Not everyone gets in.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Apply today to access private rooms, early invites, and curated networking.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side - Application Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-left"
            >
              <div className="bg-gradient-to-br from-white/10 via-white/5 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10">
                <h3 className="text-2xl font-bold text-white mb-6">Application Form</h3>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="First Name"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Last Name"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all duration-300"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="tel"
                      placeholder="WhatsApp Number"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <input
                      type="text"
                      placeholder="Current Role/Position"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 transition-all duration-300"
                    />
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-lg rounded-xl hover:from-yellow-300 hover:to-yellow-500 transition-all duration-300 shadow-xl hover:shadow-yellow-400/30"
                  >
                    Submit Application
                  </motion.button>
                </form>
                
                <p className="text-gray-400 text-sm mt-4 text-center">
                  Join the waitlist or apply now before spots fill up
                </p>
              </div>
            </motion.div>

            {/* Right Side - Testimonials Carousel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-white/5 via-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">What Members Say</h3>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFeedback}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                  >
                    <Quote className="w-12 h-12 text-yellow-400 mx-auto mb-6" />
                    <blockquote className="text-xl text-gray-300 leading-relaxed mb-6 italic">
                      "{attendeeFeedback[currentFeedback].feedback}"
                    </blockquote>
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-black font-bold">
                        {attendeeFeedback[currentFeedback].name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{attendeeFeedback[currentFeedback].name}</div>
                        <div className="text-yellow-400 text-sm">{attendeeFeedback[currentFeedback].role}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
                
                {/* Navigation dots */}
                <div className="flex justify-center space-x-2 mt-8">
                  {attendeeFeedback.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentFeedback(index)}
                      className={cn(
                        "w-3 h-3 rounded-full transition-all duration-300",
                        currentFeedback === index
                          ? "bg-yellow-400 scale-125"
                          : "bg-white/30 hover:bg-white/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="accent">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to elevate your network?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join Lebanon's most exclusive community of ambitious professionals and innovators.
          </p>
          <Button 
            onClick={() => scrollToSection("#community")}
            size="lg" 
            className="bg-primary hover:bg-primary/90"
          >
            Join NextMeetUp
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </Section>
    </>
  );
}
