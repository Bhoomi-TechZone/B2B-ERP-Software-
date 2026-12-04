import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Zap,
  Globe2,
  Award,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

const TRUSTED_LOGOS = [
  {
    name: 'Amazon',
    svg: (
      <svg className="h-7 w-auto fill-current" viewBox="0 0 92 28">
        <text x="2" y="17" className="font-bold text-[17px]" fill="currentColor" letterSpacing="-0.02em">amazon</text>
        <path d="M12 21c14 6 32 6 46 0" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M54 19l5 1-2 4" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    name: 'Snowflake',
    svg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 110 24">
        <path d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="30" y="17" className="font-bold text-[14px]" fill="currentColor" letterSpacing="0.05em">snowflake</text>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    svg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 70 24">
        <text x="0" y="18" className="font-extrabold text-[18px]" fill="currentColor" letterSpacing="-0.03em">stripe</text>
      </svg>
    ),
  },
  {
    name: 'Scale AI',
    svg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 90 24">
        <rect x="0" y="5" width="14" height="14" rx="3" fill="#FF6B00" />
        <text x="22" y="17" className="font-bold text-[14px]" fill="currentColor" letterSpacing="0.04em">scale ai</text>
      </svg>
    ),
  },
  {
    name: 'Revolut',
    svg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 85 24">
        <text x="0" y="17" className="font-black text-[16px]" fill="currentColor" letterSpacing="0.02em">Revolut</text>
      </svg>
    ),
  },
  {
    name: 'Vercel',
    svg: (
      <svg className="h-6 w-auto fill-current" viewBox="0 0 85 24">
        <path d="M8 4L16 18H0L8 4Z" fill="currentColor" />
        <text x="23" y="16" className="font-semibold text-[14px]" fill="currentColor" letterSpacing="0.04em">Vercel</text>
      </svg>
    ),
  },
];

export default function CustomerTrustSection() {
  const { isLight } = useTheme();

  return (
    <div className="relative w-full overflow-hidden select-none">
      {/* ========================================================= */}
      {/* CUSTOMER-TRUST SECTION CONTAINING COMPANY LOGOS           */}
      {/* ========================================================= */}
      <section
        id="trusted-leaders"
        className={`relative w-full py-16 sm:py-24 px-5 sm:px-10 transition-colors duration-300 ${
          isLight ? 'bg-[#EFE9E4]' : 'bg-[#0a0404]'
        }`}
      >
        <div className="max-w-[1320px] mx-auto text-center space-y-10">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={`text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase ${
              isLight ? 'text-gray-600' : 'text-gray-400'
            }`}>
              TRUSTED BY HIGH-GROWTH INDUSTRY LEADERS
            </p>
          </motion.div>

          {/* Logo Grid with Elegant Hover and Opacity */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-12 items-center justify-items-center opacity-85"
          >
            {TRUSTED_LOGOS.map((company, i) => (
              <div
                key={company.name}
                className={`transition-colors duration-300 flex items-center justify-center p-2 ${
                  isLight
                    ? 'text-gray-600 hover:text-gray-950'
                    : 'text-gray-400 hover:text-white'
                }`}
                title={company.name}
              >
                {company.svg}
              </div>
            ))}
          </motion.div>

          {/* Company Contact & Office Details */}
          <div className={`pt-8 sm:pt-10 border-t text-left grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 ${
            isLight ? 'border-gray-300/80' : 'border-white/10'
          }`}>
            {/* Call Us */}
            <div className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
              isLight ? 'bg-white/75 border-gray-200/80' : 'bg-white/[0.03] border-white/10'
            }`}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <h4 className={`text-xs sm:text-sm font-bold tracking-wide uppercase ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  Call Us
                </h4>
              </div>
              <div className={`space-y-1 text-xs sm:text-[13px] ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                <a href="tel:+918130787194" className="block hover:text-[#FF6B00] transition-colors">
                  +91 8130787194
                </a>
                <a href="tel:01204145519" className="block hover:text-[#FF6B00] transition-colors">
                  0120-4145519
                </a>
              </div>
            </div>

            {/* Email Us */}
            <div className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
              isLight ? 'bg-white/75 border-gray-200/80' : 'bg-white/[0.03] border-white/10'
            }`}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <h4 className={`text-xs sm:text-sm font-bold tracking-wide uppercase ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  Email Us
                </h4>
              </div>
              <div className={`text-xs sm:text-[13px] break-all ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                <a href="mailto:info@bhoomitechzone.in" className="hover:text-[#FF6B00] transition-colors">
                  info@bhoomitechzone.in
                </a>
              </div>
            </div>

            {/* India Office */}
            <div className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
              isLight ? 'bg-white/75 border-gray-200/80' : 'bg-white/[0.03] border-white/10'
            }`}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className={`text-xs sm:text-sm font-bold tracking-wide uppercase ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  India Office
                </h4>
              </div>
              <p className={`text-xs sm:text-[13px] leading-relaxed ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                A-43, A Block, Sector 63<br />
                Noida, Uttar Pradesh 201301
              </p>
            </div>

            {/* USA Office */}
            <div className={`rounded-2xl p-4 sm:p-5 border transition-colors ${
              isLight ? 'bg-white/75 border-gray-200/80' : 'bg-white/[0.03] border-white/10'
            }`}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className={`text-xs sm:text-sm font-bold tracking-wide uppercase ${
                  isLight ? 'text-gray-900' : 'text-white'
                }`}>
                  USA Office
                </h4>
              </div>
              <p className={`text-xs sm:text-[13px] leading-relaxed ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                15442 Ventura Blvd. Ste 201-1736<br />
                Sherman Oaks, CA 91403
              </p>
            </div>
          </div>

          {/* Bottom Footer Info */}
          <div className={`pt-8 sm:pt-12 border-t flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs gap-4 ${
            isLight ? 'border-gray-300/80 text-gray-600' : 'border-white/10 text-gray-500'
          }`}>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-center">
              <span className={`font-semibold ${isLight ? 'text-gray-900' : 'text-gray-300'}`}>Senti</span>
              <span>© 2026 Senti Technologies Inc. All rights reserved.</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href="#privacy" className={`transition-colors ${isLight ? 'hover:text-black' : 'hover:text-gray-300'}`}>Privacy Policy</a>
              <a href="#terms" className={`transition-colors ${isLight ? 'hover:text-black' : 'hover:text-gray-300'}`}>Terms of Service</a>
              <a href="#security" className={`transition-colors ${isLight ? 'hover:text-black' : 'hover:text-gray-300'}`}>Security & Compliance</a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
