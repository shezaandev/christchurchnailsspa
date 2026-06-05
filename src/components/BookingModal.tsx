/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, Calendar as CalendarIcon, Phone, Instagram } from 'lucide-react';
import { servicesData } from '../data';

// Helper types
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId: string | null;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  
  // Date & Time states
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Details fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Error states
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset booking state when opening / closing
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedService(preselectedServiceId);
      setSelectedDate(null);
      setSelectedTime(null);
      setFullName('');
      setPhone('');
      setEmail('');
      setNotes('');
      setErrors({});
    }
  }, [isOpen, preselectedServiceId]);

  // Handle outside click to close (desktop)
  const handleBackdropClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).id === 'booking-backdrop') {
      onClose();
    }
  };

  if (!isOpen) return null;

  // 10 services definition
  const services = servicesData;

  // Render Step Content
  const handleServiceSelect = (id: string) => {
    setSelectedService(id);
  };

  const handleNextStep1 = () => {
    if (selectedService) {
      setStep(2);
    }
  };

  // ---------------------------------
  // CALENDAR CALCULATION (STEP 2)
  // ---------------------------------
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const startOfMonthDay = (year: number, month: number) => {
    // 0: Sun, 1: Mon, ..., 6: Sat
    const day = new Date(year, month, 1).getDay();
    // Re-map so Monday is 0, Sunday is 6
    return day === 0 ? 6 : day - 1;
  };

  const handleMonthChange = (offset: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1));
  };

  const handleDateSelect = (dayNum: number) => {
    const targetDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), dayNum);
    setSelectedDate(targetDate);
  };

  const isPastDate = (year: number, month: number, day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(year, month, day);
    return checkDate < today;
  };

  const isToday = (year: number, month: number, day: number) => {
    const today = new Date();
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSameDate = (d1: Date | null, year: number, month: number, day: number) => {
    if (!d1) return false;
    return d1.getDate() === day && d1.getMonth() === month && d1.getFullYear() === year;
  };

  // Mock disabled time slots for realism (e.g., 11:30 AM, 2:30 PM, 4:00 PM)
  const disabledTimeSlots = ['11:30 AM', '2:30 PM', '4:00 PM'];

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM',
    '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM',  '1:30 PM',  '2:00 PM',
    '2:30 PM',  '3:00 PM',  '3:30 PM',
    '4:00 PM',  '4:30 PM',  '5:00 PM'
  ];

  const handleNextStep2 = () => {
    if (selectedDate && selectedTime) {
      setStep(3);
    }
  };

  // ---------------------------------
  // DETAILS FORM VALIDATION (STEP 3)
  // ---------------------------------
  const validateStep3 = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Full Name is required';
    }
    
    // UK format mobile phone number validation
    const cleanPhone = phone.replace(/\s+/g, '');
    const isUkMobile = /^(?:\+44|0)7\d{9}$/.test(cleanPhone);
    
    if (!phone.trim()) {
      nextErrors.phone = 'Phone Number is required';
    } else if (!isUkMobile) {
      nextErrors.phone = 'Please enter a valid UK mobile number starting with 07 or +447';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleConfirmBooking = () => {
    if (validateStep3()) {
      setStep(4);
    }
  };

  // Find currently selected service metadata
  const activeServiceObj = services.find(s => s.id === selectedService) || services[0];

  // Format date readable
  const formatSelectedDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div
      id="booking-backdrop"
      className="fixed inset-0 bg-espresso/40 backdrop-blur-sm z-50 flex items-end justify-center md:items-center p-0 md:p-4"
      onClick={handleBackdropClick}
    >
      <motion.div
        id="booking-modal-card"
        className="w-full bg-linen md:bg-white text-espresso flex flex-col max-h-[92vh] md:max-h-[85vh] md:max-w-[560px] md:rounded-[24px] rounded-t-[24px] shadow-2xl overflow-hidden"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div id="booking-modal-header" className="px-6 py-4 border-b border-divider flex items-center justify-between shrink-0 bg-white md:bg-transparent">
          <div className="flex items-center space-x-3">
            {step > 1 && step < 4 && (
              <button
                id="booking-back-btn"
                onClick={() => setStep(prev => prev - 1)}
                className="p-1 px-1.5 -ml-1.5 text-rose hover:bg-cream rounded-full transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Go back"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <span className="font-sans text-xs tracking-widest text-[#4A6358] uppercase font-bold">
              {step < 4 ? `Step ${step} of 4` : 'Complete!'}
            </span>
          </div>
          <button
            id="booking-close-btn"
            onClick={onClose}
            className="p-1.5 text-espresso/60 hover:text-rose hover:bg-cream rounded-full transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* PROGRESS BAR */}
        <div id="booking-progress-bar" className="px-8 py-4 bg-cream/50 md:bg-linen/20 border-b border-divider/65 shrink-0">
          <div className="w-full max-w-[380px] mx-auto flex items-center justify-between relative">
            
            {/* Background connecting lines segment */}
            <div className="absolute top-[10px] left-3 right-3 h-[2px] bg-divider/60 -z-10" />
            
            {/* Active filled line segments */}
            <div 
              className="absolute top-[10px] left-3 h-[2px] bg-[#4A6358] -z-10 transition-all duration-300"
              style={{
                width: `${step === 1 ? '0%' : step === 2 ? '33.33%' : step === 3 ? '66.66%' : '100%'}`,
              }}
            />

            {/* Bubble 1: Service */}
            <div className="flex flex-col items-center select-none">
              <div 
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  step > 1 
                    ? 'bg-[#4A6358] border-[#4A6358] text-white' 
                    : step === 1 
                    ? 'bg-[#F0F4F2] border-[#4A6358] text-[#4A6358]' 
                    : 'bg-white border-divider text-muted'
                }`}
              >
                {step > 1 ? '✓' : '1'}
              </div>
              <span className={`text-[10px] tracking-wide mt-1.5 font-semibold ${step >= 1 ? 'text-[#4A6358]' : 'text-muted'}`}>
                Service
              </span>
            </div>

            {/* Bubble 2: Date */}
            <div className="flex flex-col items-center select-none">
              <div 
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  step > 2 
                    ? 'bg-[#4A6358] border-[#4A6358] text-white' 
                    : step === 2 
                    ? 'bg-[#F0F4F2] border-[#4A6358] text-[#4A6358]' 
                    : 'bg-white border-divider text-muted'
                }`}
              >
                {step > 2 ? '✓' : '2'}
              </div>
              <span className={`text-[10px] tracking-wide mt-1.5 font-semibold ${step >= 2 ? 'text-[#4A6358]' : 'text-muted'}`}>
                Date
              </span>
            </div>

            {/* Bubble 3: Details */}
            <div className="flex flex-col items-center select-none">
              <div 
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  step > 3 
                    ? 'bg-[#4A6358] border-[#4A6358] text-white' 
                    : step === 3 
                    ? 'bg-[#F0F4F2] border-[#4A6358] text-[#4A6358]' 
                    : 'bg-white border-divider text-muted'
                }`}
              >
                {step > 3 ? '✓' : '3'}
              </div>
              <span className={`text-[10px] tracking-wide mt-1.5 font-semibold ${step >= 3 ? 'text-[#4A6358]' : 'text-muted'}`}>
                Details
              </span>
            </div>

            {/* Bubble 4: Done */}
            <div className="flex flex-col items-center select-none">
              <div 
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  step === 4 
                    ? 'bg-[#4A6358] border-[#4A6358] text-white' 
                    : 'bg-white border-divider text-muted'
                }`}
              >
                4
              </div>
              <span className={`text-[10px] tracking-wide mt-1.5 font-semibold ${step === 4 ? 'text-[#4A6358]' : 'text-muted'}`}>
                Done
              </span>
            </div>

          </div>
        </div>

        {/* MODAL BODY (SCROLLABLE CONTENT) */}
        <div id="booking-modal-body" className="flex-1 overflow-y-auto px-6 py-6 font-sans">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SELECT YOUR SERVICE */}
            {step === 1 && (
              <motion.div
                id="booking-step-1"
                key="step-1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="text-center md:text-left mb-4">
                  <h2 className="font-serif text-2xl md:text-3xl text-espresso leading-tight font-medium">
                    What would you like today?
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[46vh] overflow-y-auto pr-1">
                  {services.map((item) => {
                    const isSelected = selectedService === item.id;
                    return (
                      <div
                        id={`booking-card-${item.id}`}
                        key={item.id}
                        onClick={() => handleServiceSelect(item.id)}
                        className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 text-left flex flex-col justify-between hover:border-[#4A6358] hover:shadow-sm ${
                          isSelected 
                            ? 'border-[#4A6358] bg-[#F0F4F2]' 
                            : 'border-divider bg-white'
                        }`}
                      >
                        <div className="w-full">
                          <h4 className="font-serif text-[15.5px] font-bold text-espresso leading-snug">
                            {item.name}
                          </h4>
                        </div>
                        <div className="flex items-center justify-between mt-3.5">
                          <span className="font-sans text-[10px] tracking-wider uppercase font-semibold text-muted bg-[#F7F4F0] px-2 py-0.5 rounded">
                            {item.duration}
                          </span>
                          <span className="font-serif text-[15px] font-bold text-rose">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-divider shrink-0 flex justify-end">
                  <button
                    id="booking-btn-next-1"
                    onClick={handleNextStep1}
                    disabled={!selectedService}
                    className={`font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-3.5 rounded-full transition-all duration-200 select-none ${
                      selectedService 
                        ? 'bg-[#4A6358] hover:bg-[#4A6358]/90 text-white shadow-md active:translate-y-0.5' 
                        : 'bg-divider text-muted/65 cursor-not-allowed'
                    }`}
                  >
                    NEXT →
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PICK A DATE & TIME */}
            {step === 2 && (
              <motion.div
                id="booking-step-2"
                key="step-2"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="text-center md:text-left mb-2">
                  <h2 className="font-serif text-2xl md:text-3xl text-espresso leading-tight font-medium">
                    When works for you?
                  </h2>
                </div>

                {/* Calendar container with a nice bordered container */}
                <div className="border border-divider bg-white rounded-2xl p-4 shadow-sm">
                  {/* Calendar Navigation header */}
                  <div className="flex items-center justify-between mb-4 px-1">
                    <h3 className="font-serif text-base font-bold text-espresso">
                      {currentMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                    </h3>
                    <div className="flex space-x-2">
                      <button
                        id="prev-month-btn"
                        onClick={() => handleMonthChange(-1)}
                        className="p-1 hover:bg-cream rounded-full transition-colors text-rose cursor-pointer"
                        aria-label="Previous month"
                      >
                        ←
                      </button>
                      <button
                        id="next-month-btn"
                        onClick={() => handleMonthChange(1)}
                        className="p-1 hover:bg-cream rounded-full transition-colors text-rose cursor-pointer"
                        aria-label="Next month"
                      >
                        →
                      </button>
                    </div>
                  </div>

                  {/* Day Names Grid */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-bold tracking-widest text-[#4A6358] mb-2">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((val, idx) => (
                      <div key={idx}>{val}</div>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div className="grid grid-cols-7 text-center gap-1">
                    {/* Empty cells based on monthly offset */}
                    {[...Array(startOfMonthDay(currentMonth.getFullYear(), currentMonth.getMonth()))].map((_, i) => (
                      <div key={`empty-${i}`} className="aspect-square" />
                    ))}

                    {/* Month Day count */}
                    {[...Array(getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth()))].map((_, i) => {
                      const dNum = i + 1;
                      const isPast = isPastDate(currentMonth.getFullYear(), currentMonth.getMonth(), dNum);
                      const isSel = isSameDate(selectedDate, currentMonth.getFullYear(), currentMonth.getMonth(), dNum);
                      const isCurrentDay = isToday(currentMonth.getFullYear(), currentMonth.getMonth(), dNum);

                      return (
                        <button
                          key={`day-${dNum}`}
                          id={`calendar-day-${dNum}`}
                          disabled={isPast}
                          onClick={() => handleDateSelect(dNum)}
                          className={`aspect-square text-xs rounded-full font-medium flex items-center justify-center transition-all duration-150 ${
                            isPast 
                              ? 'text-muted/40 cursor-not-allowed font-light' 
                              : isSel 
                              ? 'bg-[#4A6358] text-white font-bold shadow-sm' 
                              : isCurrentDay 
                              ? 'border border-[#4A6358] text-[#4A6358] font-bold hover:bg-[#F0F4F2]' 
                              : 'hover:bg-cream text-espresso text-sans font-medium'
                          }`}
                        >
                          {dNum}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Below Calendar: Time slot grid if date is chosen */}
                {selectedDate && (
                  <div id="booking-time-grid-container" className="space-y-3 animate-fade-in">
                    <h4 className="font-serif text-sm font-bold text-espresso flex items-center">
                      <CalendarIcon size={14} className="mr-1.5 text-rose" />
                      Select time for {selectedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </h4>
                    
                    <div className="grid grid-cols-3 gap-2 max-h-[160px] overflow-y-auto pr-1">
                      {timeSlots.map((time) => {
                        const isUnavailable = disabledTimeSlots.includes(time);
                        const isTimeSelected = selectedTime === time;

                        return (
                          <button
                            id={`time-slot-${time.replace(/[:\s]/g, '-')}`}
                            key={time}
                            disabled={isUnavailable}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 text-[11px] font-sans font-bold tracking-wider rounded-lg border transition-all ${
                              isUnavailable
                                ? 'bg-divider/40 text-muted/40 border-divider/40 cursor-not-allowed line-through'
                                : isTimeSelected
                                ? 'bg-[#4A6358] border-[#4A6358] text-white shadow-sm'
                                : 'bg-white border-divider text-espresso hover:border-[#4A6358] hover:bg-[#F0F4F2]/30'
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-divider shrink-0 flex justify-end">
                  <button
                    id="booking-btn-next-2"
                    onClick={handleNextStep2}
                    disabled={!selectedDate || !selectedTime}
                    className={`font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-3.5 rounded-full transition-all duration-200 select-none ${
                      selectedDate && selectedTime 
                        ? 'bg-[#4A6358] hover:bg-[#4A6358]/90 text-white shadow-md active:translate-y-0.5' 
                        : 'bg-divider text-muted/65 cursor-not-allowed'
                    }`}
                  >
                    NEXT →
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: YOUR DETAILS */}
            {step === 3 && (
              <motion.div
                id="booking-step-3"
                key="step-3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="text-center md:text-left mb-2">
                  <h2 className="font-serif text-2xl md:text-3xl text-espresso leading-tight font-medium">
                    Just a little about you
                  </h2>
                  <p className="font-sans text-xs mt-1 text-muted">
                    So we know who to expect and how to reach you.
                  </p>
                </div>

                <div className="space-y-4 max-h-[44vh] overflow-y-auto pr-1">
                  {/* Full Name */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="fullname" className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4A6358] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullname"
                      type="text"
                      placeholder="e.g. Sophie Williams"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`font-sans text-[13.5px] border rounded-lg px-3.5 py-2.5 outline-none bg-cream/30 focus:bg-white focus:shadow-sm transition-all ${
                        errors.fullName 
                          ? 'border-rose focus:border-rose' 
                          : 'border-divider focus:border-[#4A6358]'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="text-rose text-[11px] mt-1 font-semibold">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="phone" className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4A6358] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 07700 900123"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`font-sans text-[13.5px] border rounded-lg px-3.5 py-2.5 outline-none bg-cream/30 focus:bg-white focus:shadow-sm transition-all ${
                        errors.phone 
                          ? 'border-rose focus:border-rose' 
                          : 'border-divider focus:border-[#4A6358]'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-rose text-[11px] mt-1 font-semibold leading-snug">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="email" className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4A6358] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Optional but handy for reminders"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="font-sans text-[13.5px] border border-divider rounded-lg px-3.5 py-2.5 outline-none bg-cream/30 focus:bg-white focus:border-[#4A6358] focus:shadow-sm transition-all"
                    />
                  </div>

                  {/* Message / Anything we should know? */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="notes" className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4A6358] mb-1.5">
                      Anything we should know?
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Allergies, nail conditions, inspo ideas — anything helps!"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="font-sans text-[13.5px] border border-divider rounded-lg px-3.5 py-2.5 outline-none bg-cream/30 focus:bg-white focus:border-[#4A6358] focus:shadow-sm transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-divider shrink-0 flex justify-end">
                  <button
                    id="booking-btn-confirm"
                    onClick={handleConfirmBooking}
                    className="font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-3.5 rounded-full transition-all duration-200 select-none bg-[#4A6358] hover:bg-[#4A6358]/90 text-white shadow-md active:translate-y-0.5"
                  >
                    CONFIRM BOOKING →
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CONFIRMATION */}
            {step === 4 && (
              <motion.div
                id="booking-step-4"
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-center"
              >
                <div>
                  <h2 className="font-serif italic text-3xl md:text-4xl text-rose leading-tight font-light">
                    You're all booked in!
                  </h2>
                  <p className="font-sans text-[13px] text-muted mt-2">
                    We can't wait to see you. Here's a summary of your appointment:
                  </p>
                </div>

                {/* Booking summary card */}
                <div id="confirmation-summary-card" className="bg-[#4A6358] text-white p-6 rounded-2xl text-left space-y-3.5 shadow-md">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-sans text-[10px] tracking-wider uppercase opacity-85">✦ SERVICE</span>
                    <span className="font-serif font-bold text-sm tracking-wide text-right">{activeServiceObj?.name}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-sans text-[10px] tracking-wider uppercase opacity-85">✦ DATE</span>
                    <span className="font-sans font-bold text-[13px] text-right">{formatSelectedDate(selectedDate)}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-sans text-[10px] tracking-wider uppercase opacity-85">✦ TIME</span>
                    <span className="font-sans font-bold text-[13px] text-right">{selectedTime}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-sans text-[10px] tracking-wider uppercase opacity-85">✦ DURATION</span>
                    <span className="font-sans font-bold text-[13px] text-right">{activeServiceObj?.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[10px] tracking-wider uppercase opacity-85">✦ NAME</span>
                    <span className="font-sans font-bold text-[13px] text-right">{fullName}</span>
                  </div>
                </div>

                <div className="text-center font-sans space-y-4">
                  <p className="text-xs text-muted leading-relaxed px-4">
                    We'll be in touch to confirm. If you need to make any changes, give us a call:
                  </p>
                  
                  {/* Tappable telephone node */}
                  <a
                    id="confirmation-phone-link"
                    href="tel:07455749669"
                    className="inline-flex items-center space-x-2 text-[#4A6358] hover:text-rose font-bold text-base transition-colors py-1 px-4 bg-[#F0F4F2] rounded-full"
                  >
                    <Phone size={14} className="animate-bounce" />
                    <span>07455 749669</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-col space-y-3.5">
                  <a
                    id="confirmation-insta-btn"
                    href="https://www.instagram.com/christchurchnailsspa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 bg-[#4A6358] hover:bg-[#4A6358]/90 text-white font-sans text-xs font-bold tracking-[0.16em] uppercase py-4 rounded-full transition-all hover:shadow-md cursor-pointer"
                  >
                    <Instagram size={14} />
                    <span>FOLLOW US ON INSTAGRAM →</span>
                  </a>

                  <button
                    id="confirmation-close-btn"
                    onClick={onClose}
                    className="border border-espresso/35 text-espresso hover:bg-espresso/5 font-sans text-xs font-bold tracking-[0.16em] uppercase py-3.5 rounded-full transition-all cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
