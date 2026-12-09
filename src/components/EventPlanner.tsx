import React, { useEffect, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Download, RotateCcw, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppButton';

const STYLE_IMAGES: Record<string, string> = {
  'Royal Buffet': SITE_IMAGES.heroBuffet,
  'Traditional Pakistani': SITE_IMAGES.bbqBiryani,
  'Premium Dining': SITE_IMAGES.heroFeast,
  'Elegant Food Presentation': SITE_IMAGES.royalDesserts,
};

interface EventPlannerProps {
  preselectedEventType?: string | null;
}

export const EventPlanner: React.FC<EventPlannerProps> = ({ preselectedEventType }) => {
  const { t, isRtl, language } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [eventType, setEventType] = useState<string>(t.planner.eventTypes[0]);
  const [eventDate, setEventDate] = useState<string>('');
  const [guestRange, setGuestRange] = useState<string>(t.planner.guestRanges[2]);
  const [cateringStyle, setCateringStyle] = useState<string>(t.planner.cateringStyles[0].id);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [icsNotice, setIcsNotice] = useState('');

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!preselectedEventType) return;
    const matchIndex = [
      'Wedding',
      'Mehndi',
      'Mayoun',
      'Nikkah',
      'Walima',
      'Birthday',
      'Corporate Event',
      'Private Gathering',
      'Other',
    ].indexOf(preselectedEventType);
    if (matchIndex >= 0 && t.planner.eventTypes[matchIndex]) {
      setEventType(t.planner.eventTypes[matchIndex]);
      setStep(0);
    }
  }, [preselectedEventType, t.planner.eventTypes]);

  // Keep selected strings synced when language changes
  useEffect(() => {
    setEventType((prev) =>
      t.planner.eventTypes.includes(prev as never) ? prev : t.planner.eventTypes[0]
    );
    setGuestRange((prev) =>
      t.planner.guestRanges.includes(prev as never) ? prev : t.planner.guestRanges[2]
    );
  }, [language, t.planner.eventTypes, t.planner.guestRanges]);

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1 && !eventDate) {
      setErrorMsg(t.planner.dateRequired);
      return false;
    }
    if (step === 4) {
      if (fullName.trim().length < 2) {
        setErrorMsg(t.planner.validationName);
        return false;
      }
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7) {
        setErrorMsg(t.planner.validationPhone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setStep(0);
    setEventType(t.planner.eventTypes[0]);
    setEventDate('');
    setGuestRange(t.planner.guestRanges[2]);
    setCateringStyle(t.planner.cateringStyles[0].id);
    setFullName('');
    setPhone('');
    setNotes('');
    setErrorMsg('');
    setIcsNotice('');
  };

  const selectedStyleTitle =
    t.planner.cateringStyles.find((s) => s.id === cateringStyle)?.title ?? cateringStyle;

  const formattedMessage = [
    'Assalam-o-Alaikum NSK Caterers & Event Planner!',
    '',
    'I would like to discuss catering for my upcoming event:',
    `• Event Type: ${eventType}`,
    `• Event Date: ${eventDate || 'Flexible / To Be Confirmed'}`,
    `• Guest Count: ${guestRange}`,
    `• Catering Style: ${selectedStyleTitle}`,
    `• Name: ${fullName.trim() || 'Not provided'}`,
    `• Phone: ${phone.trim() || 'Not provided'}`,
    notes.trim() ? `• Additional Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;
    const url = buildWhatsAppUrl(formattedMessage);
    trackWhatsAppClick('event_planner_submit', formattedMessage, url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadICS = () => {
    if (!eventDate) {
      setErrorMsg(t.planner.dateRequired);
      return;
    }
    setErrorMsg('');
    const dateCompact = eventDate.replace(/-/g, '');
    // End date = next day for all-day ICS event
    const d = new Date(`${eventDate}T00:00:00`);
    d.setDate(d.getDate() + 1);
    const nextDayCompact = d.toISOString().split('T')[0].replace(/-/g, '');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NSK Caterers & Event Planner//Event Reminder//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:nsk-${dateCompact}-${Date.now()}@nskcaterers`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dateCompact}`,
      `DTEND;VALUE=DATE:${nextDayCompact}`,
      `SUMMARY:${eventType} - NSK Caterers & Event Planner`,
      `DESCRIPTION:Catering Style: ${selectedStyleTitle} | Estimated Guests: ${guestRange} | Contact: +92 308 2038396`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `NSK-${eventType.replace(/\s+/g, '-')}-${eventDate}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setIcsNotice(t.planner.icsDownloaded);
    window.setTimeout(() => setIcsNotice(''), 4000);
  };

  const progressPercent = ((step + 1) / 5) * 100;

  return (
    <section
      id="planner"
      className="relative w-full py-20 lg:py-28 bg-[#050505] text-[#F8F3E9] border-t border-[#D4A52C]/15"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`text-xs tracking-[0.24em] text-[#D4A52C] font-medium uppercase mb-3 ${
              isRtl ? 'font-urdu text-sm tracking-normal' : ''
            }`}
          >
            {t.planner.eyebrow}
          </p>
          <h2
            className={`text-[#F8F3E9] font-semibold [text-wrap:balance] ${
              isRtl
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.7]'
                : 'font-cinzel text-3xl sm:text-4xl lg:text-[42px]'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#E9DDC8]/80 leading-relaxed ${
              isRtl ? 'font-urdu text-base leading-[2]' : ''
            }`}
          >
            {t.planner.subheading}
          </p>
        </div>

        {/* Interactive Planner Container */}
        <div className="bg-[#0B0B0B] border border-[#D4A52C]/35 rounded-sm p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
          {/* Top Step Indicators & Progress Bar */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#E8C766] tabular-nums">
                <span>{t.planner.stepLabel}</span>
                <span>{step + 1}</span>
                <span>{t.planner.ofLabel}</span>
                <span>5</span>
                <span aria-hidden="true" className="text-[#D4A52C]/50">
                  ·
                </span>
                <span className={isRtl ? 'font-urdu text-sm tracking-normal' : ''}>
                  {t.planner.steps[step]}
                </span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#E9DDC8]/65 hover:text-[#E8C766] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.planner.resetBtn}</span>
              </button>
            </div>

            {/* Step Tabs */}
            <div className="grid grid-cols-5 gap-2 mb-3">
              {t.planner.steps.map((label, idx) => {
                const isActive = idx === step;
                const isDone = idx < step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (idx < step) {
                        setErrorMsg('');
                        setStep(idx);
                      }
                    }}
                    disabled={idx > step}
                    className={`text-left py-2 px-2 rounded-sm border text-[11px] sm:text-xs transition-colors truncate ${
                      isActive
                        ? 'border-[#D4A52C] bg-[#D4A52C]/12 text-[#E8C766] font-medium'
                        : isDone
                        ? 'border-[#D4A52C]/40 text-[#E9DDC8]/85 hover:border-[#D4A52C] cursor-pointer'
                        : 'border-[#242424] text-[#E9DDC8]/40 cursor-not-allowed'
                    } ${isRtl ? 'text-right font-urdu' : ''}`}
                  >
                    <span className="tabular-nums opacity-75">0{idx + 1}. </span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Gold Progress Bar */}
            <div className="w-full h-1 bg-[#242424] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#A77B24] via-[#D4A52C] to-[#E8C766] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Animated Step Content */}
          <form onSubmit={handleWhatsAppSubmit} noValidate>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? 16 : -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3
                    className={`text-xl sm:text-2xl text-[#F8F3E9] mb-6 ${
                      isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant font-semibold'
                    }`}
                  >
                    {t.planner.step1Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {t.planner.eventTypes.map((typeOption) => {
                      const selected = eventType === typeOption;
                      return (
                        <button
                          key={typeOption}
                          type="button"
                          onClick={() => setEventType(typeOption)}
                          aria-pressed={selected}
                          className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-sm border text-sm transition-all duration-200 cursor-pointer min-h-[48px] ${
                            selected
                              ? 'border-[#D4A52C] bg-[#D4A52C]/15 text-[#E8C766] font-medium'
                              : 'border-[#242424] bg-[#050505] text-[#E9DDC8]/85 hover:border-[#D4A52C]/50'
                          }`}
                        >
                          <span className={isRtl ? 'font-urdu text-base' : ''}>{typeOption}</span>
                          {selected && <Check className="w-4 h-4 text-[#D4A52C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? 16 : -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3
                    className={`text-xl sm:text-2xl text-[#F8F3E9] mb-2 ${
                      isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant font-semibold'
                    }`}
                  >
                    {t.planner.step2Title}
                  </h3>
                  <p
                    className={`text-sm text-[#E9DDC8]/75 mb-6 ${
                      isRtl ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.planner.dateHint}
                  </p>

                  <div className="max-w-md">
                    <label
                      htmlFor="planner-event-date"
                      className="block text-xs uppercase tracking-widest text-[#D4A52C] mb-2"
                    >
                      {t.planner.dateLabel}
                    </label>
                    <div className="relative">
                      <Calendar
                        aria-hidden="true"
                        className={`w-4 h-4 text-[#D4A52C] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                          isRtl ? 'left-4' : 'right-4'
                        }`}
                      />
                      <input
                        id="planner-event-date"
                        type="date"
                        min={todayIso}
                        value={eventDate}
                        onChange={(e) => {
                          setEventDate(e.target.value);
                          setErrorMsg('');
                        }}
                        className="w-full px-4 py-3.5 bg-[#050505] border border-[#D4A52C]/50 rounded-sm text-[#F8F3E9] text-sm focus:outline-none focus:border-[#E8C766] [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? 16 : -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3
                    className={`text-xl sm:text-2xl text-[#F8F3E9] mb-6 ${
                      isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant font-semibold'
                    }`}
                  >
                    {t.planner.step3Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {t.planner.guestRanges.map((range) => {
                      const selected = guestRange === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setGuestRange(range)}
                          aria-pressed={selected}
                          className={`flex items-center justify-between gap-3 px-5 py-4 rounded-sm border text-sm transition-all duration-200 cursor-pointer tabular-nums min-h-[52px] ${
                            selected
                              ? 'border-[#D4A52C] bg-[#D4A52C]/15 text-[#E8C766] font-medium'
                              : 'border-[#242424] bg-[#050505] text-[#E9DDC8]/85 hover:border-[#D4A52C]/50'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Users className="w-4 h-4 text-[#D4A52C]/80 shrink-0" />
                            <span className={isRtl ? 'font-urdu text-base' : ''}>{range}</span>
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#D4A52C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? 16 : -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3
                    className={`text-xl sm:text-2xl text-[#F8F3E9] mb-6 ${
                      isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant font-semibold'
                    }`}
                  >
                    {t.planner.step4Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {t.planner.cateringStyles.map((styleItem) => {
                      const selected = cateringStyle === styleItem.id;
                      return (
                        <button
                          key={styleItem.id}
                          type="button"
                          onClick={() => setCateringStyle(styleItem.id)}
                          aria-pressed={selected}
                          className={`group text-left rounded-sm border overflow-hidden transition-all duration-200 cursor-pointer flex flex-col ${
                            selected
                              ? 'border-[#D4A52C] bg-[#D4A52C]/12 ring-1 ring-[#D4A52C]'
                              : 'border-[#242424] bg-[#050505] hover:border-[#D4A52C]/55'
                          } ${isRtl ? 'text-right' : ''}`}
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <ResilientImage
                              src={STYLE_IMAGES[styleItem.id]}
                              alt={styleItem.title}
                              className="w-full h-full"
                              imgClassName="group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span
                                  className={`text-sm font-semibold ${
                                    selected ? 'text-[#E8C766]' : 'text-[#F8F3E9]'
                                  } ${isRtl ? 'font-urdu text-base' : 'font-cinzel'}`}
                                >
                                  {styleItem.title}
                                </span>
                                {selected && <Check className="w-4 h-4 text-[#D4A52C] shrink-0" />}
                              </div>
                              <p
                                className={`text-xs text-[#E9DDC8]/75 leading-relaxed ${
                                  isRtl ? 'font-urdu text-sm leading-[1.9]' : ''
                                }`}
                              >
                                {styleItem.desc}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: isRtl ? 16 : -16 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <h3
                      className={`text-xl sm:text-2xl text-[#F8F3E9] mb-2 ${
                        isRtl ? 'font-urdu leading-[1.8]' : 'font-cormorant font-semibold'
                      }`}
                    >
                      {t.planner.step5Title}
                    </h3>

                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs uppercase tracking-wider text-[#D4A52C] mb-1.5"
                      >
                        {t.planner.fullNameLabel}
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder={t.planner.fullNamePlaceholder}
                        className="w-full px-4 py-3 bg-[#050505] border border-[#242424] focus:border-[#D4A52C] rounded-sm text-sm text-[#F8F3E9] placeholder:text-[#E9DDC8]/35 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs uppercase tracking-wider text-[#D4A52C] mb-1.5"
                      >
                        {t.planner.phoneLabel}
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder={t.planner.phonePlaceholder}
                        className="w-full px-4 py-3 bg-[#050505] border border-[#242424] focus:border-[#D4A52C] rounded-sm text-sm text-[#F8F3E9] placeholder:text-[#E9DDC8]/35 focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-notes"
                        className="block text-xs uppercase tracking-wider text-[#D4A52C] mb-1.5"
                      >
                        {t.planner.notesLabel}
                      </label>
                      <textarea
                        id="planner-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.planner.notesPlaceholder}
                        className="w-full px-4 py-3 bg-[#050505] border border-[#242424] focus:border-[#D4A52C] rounded-sm text-sm text-[#F8F3E9] placeholder:text-[#E9DDC8]/35 focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  {/* Live Brief Summary & Save the Date */}
                  <div className="lg:col-span-5 bg-[#050505] border border-[#D4A52C]/30 rounded-sm p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <h4 className="font-cinzel text-sm tracking-widest uppercase text-[#E8C766] pb-3 border-b border-[#D4A52C]/20 mb-4">
                        {t.planner.summaryHeading}
                      </h4>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#E9DDC8]/60">{t.planner.steps[0]}</dt>
                          <dd className="text-[#F8F3E9] font-medium text-right">{eventType}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#E9DDC8]/60">{t.planner.steps[1]}</dt>
                          <dd className="text-[#F8F3E9] font-medium tabular-nums text-right">
                            {eventDate}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#E9DDC8]/60">{t.planner.steps[2]}</dt>
                          <dd className="text-[#F8F3E9] font-medium tabular-nums text-right">
                            {guestRange}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#E9DDC8]/60">{t.planner.steps[3]}</dt>
                          <dd className="text-[#E8C766] font-medium text-right">
                            {selectedStyleTitle}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D4A52C]/20 space-y-3">
                      <button
                        type="button"
                        onClick={handleDownloadICS}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#D4A52C]/55 text-[#E8C766] hover:bg-[#D4A52C]/12 rounded-sm transition-colors cursor-pointer min-h-[42px]"
                      >
                        <Download className="w-4 h-4 shrink-0" />
                        <span>{t.planner.saveDateBtn}</span>
                      </button>

                      {icsNotice && (
                        <p className="text-xs text-[#E8C766] text-center">{icsNotice}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Validation Message */}
            {errorMsg && (
              <p role="alert" className="mt-4 text-xs sm:text-sm text-amber-400 font-medium">
                {errorMsg}
              </p>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 pt-6 border-t border-[#242424] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={step === 0}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm border rounded-sm transition-colors min-h-[44px] ${
                  step === 0
                    ? 'border-[#242424] text-[#E9DDC8]/30 cursor-not-allowed'
                    : 'border-[#D4A52C]/45 text-[#E9DDC8] hover:border-[#D4A52C] hover:text-[#E8C766] cursor-pointer'
                }`}
              >
                <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{t.planner.prevBtn}</span>
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-2.5 text-sm font-medium bg-[#D4A52C] text-[#050505] hover:bg-[#E8C766] rounded-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>{t.planner.nextBtn}</span>
                  <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-medium bg-[#D4A52C] text-[#050505] hover:bg-[#E8C766] rounded-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.planner.sendWhatsappBtn}</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
