'use client'

import React, { useState } from 'react'
import Link from 'next/link';
import { sendLeadEmail } from '../actions/send-email';
import TrustGrid from '@/components/TrustGrid';
import { BUSINESS } from '@/lib/config';
import { getOpinlyAnonId, identifyOpinly } from '@/lib/opinly-client';
import { getLeadAttribution } from '@/lib/attribution';
import { sanitizePhoneInput } from '@/lib/phone';
import { trackFormCompleted } from '@/hooks/useGtm';

type FormData = { name: string; email: string; phone: string; suburb: string }
type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const ContactPage = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', phone: '', suburb: '' })
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (e.target.name === 'phone') {
      setFormData(prev => ({ ...prev, phone: sanitizePhoneInput(e.target.value) }))
    }
  }

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.email || !formData.suburb) return
    setStatus('loading')
    try {
      if (formData.email) {
        identifyOpinly(formData.email)
      }
      const attribution = getLeadAttribution("Contact Page - Main Form");
      const cleanPhone = sanitizePhoneInput(formData.phone);
      const result = await sendLeadEmail({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: cleanPhone,
        suburb: formData.suburb.trim(),
        anonId: getOpinlyAnonId(),
        ...attribution,
      })
      if (result.success) trackFormCompleted('contact_page')
      setStatus(result.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const isDisabled = status === 'loading' || status === 'success'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* HERO */}

      <section className="bg-brand-navy text-white pt-32 sm:pt-36 pb-16 sm:pb-24 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Contact Aspect Window Cleaning Perth
        </h1>
      </section>

      {/* MAIN */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

        {/* INFO */}
        <div className="flex flex-col">
          <h2 className="text-[#000080] text-2xl font-black uppercase tracking-wider">
            Why Choose Aspect Window Cleaning in Perth
          </h2>
          <div className="w-10 h-1 bg-[#ffea68] mt-2 mb-5" />
          <p className="text-brand-slate text-sm leading-relaxed mb-10">
            Get in touch with <strong>Aspect Window Cleaning Perth</strong> for fast, streak-free residential and commercial window cleaning. Our trained local team uses professional-grade pure water equipment to bring clarity and shine to every pane across Greater Perth.
          </p>

          <div className="flex flex-col gap-4">
            {[
              {
                label: 'Phone',
                value: BUSINESS.phone,
                subtext: 'Click to call directly',
                href: `tel:${BUSINESS.phoneRaw}`,
                isExternal: false,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#ffea68]" aria-hidden="true">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                  </svg>
                ),
              },
              {
                label: 'Email',
                value: BUSINESS.email,
                subtext: 'Click to send an email',
                href: `mailto:${BUSINESS.email}`,
                isExternal: false,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#ffea68]" aria-hidden="true">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                ),
              },
              {
                label: 'Service Area',
                value: BUSINESS.location,
                subtext: 'View on Google Maps & See 5★ Reviews',
                href: BUSINESS.google,
                isExternal: true,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#ffea68]" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                  </svg>
                ),
              },
            ].map(item => (
              <a
                key={item.label}
                href={item.href}
                {...(item.isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-start gap-4 p-3 -mx-3 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200/80 transition-all duration-200"
              >
                <div className="w-10 h-10 bg-[#000080] group-hover:bg-[#0000a8] rounded-lg flex items-center justify-center shrink-0 transition-colors shadow-sm">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold tracking-[2px] uppercase text-brand-slate mb-0.5 group-hover:text-[#000080] transition-colors">{item.label}</p>
                  <p className="text-[#000080] font-semibold text-sm group-hover:text-action-gold transition-colors break-words">{item.value}</p>
                  <p className="text-[11px] text-brand-slate group-hover:text-brand-slate transition-colors mt-0.5">{item.subtext}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200/80 flex flex-col gap-2.5 text-xs text-brand-slate">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Helpful Resources</h3>
            <p>
              Looking for upfront rates? Check our <Link href="/pricing" className="text-brand-navy font-semibold hover:underline">Pricing & Packages</Link> or calculate your quote online.
            </p>
            <p>
              Want to see our previous jobs? Read our <Link href="/case-studies" className="text-brand-navy font-semibold hover:underline">Perth Project Case Studies</Link>.
            </p>
            <p>
              Explore our full service scope in our <Link href="/services" className="text-brand-navy font-semibold hover:underline">Services Directory</Link>.
            </p>
          </div>

        </div>

        {/* FORM */}
        <div>
          <div className="bg-white rounded-xl shadow-md border-t-4 border-[#000080] p-6 sm:p-8 md:p-10">
            <h2 className="text-[#000080] text-2xl font-black uppercase mb-1">Request a Quote</h2>
            <p className="text-brand-slate text-sm mb-7">Fill in your details and we'll be in touch shortly.</p>

            <div className="flex flex-col gap-5">
              {[
                { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Smith', auto: 'name' },
                { id: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com', auto: 'email' },
                { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '0400 000 000', auto: 'tel-national' },
                { id: 'suburb', label: 'Suburb', type: 'text', placeholder: 'e.g. Subiaco, Joondalup, Fremantle...', auto: 'address-level2' },
              ].map(field => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-xs font-semibold uppercase text-[#000080] mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    inputMode={field.id === 'phone' ? 'tel' : undefined}
                    autoComplete={field.auto}
                    placeholder={field.placeholder}
                    value={formData[field.id as keyof FormData]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isDisabled}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-[#000080] text-base placeholder-gray-400 outline-none focus:border-[#000080] focus:ring-2 focus:ring-[#000080]/10 focus:bg-white transition disabled:opacity-50"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={isDisabled}
              className="w-full mt-6 py-4 bg-[#000080] hover:bg-[#0000a8] text-white font-black uppercase tracking-widest text-sm rounded-lg transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
            >
              {status === 'loading' ? 'Sending...' : (
                <span>Send My Request <span className="text-[#ffea68]">→</span></span>
              )}
            </button>

            {status === 'success' && (
              <p className="mt-4 py-3 px-4 bg-green-50 text-green-700 text-sm font-medium rounded-lg text-center">
                ✓ Thanks! We'll be in touch within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 py-3 px-4 bg-red-50 text-red-700 text-sm font-medium rounded-lg text-center">
                Something went wrong. Please try again or <a href={`tel:${BUSINESS.phoneRaw}`} className="underline font-bold hover:text-red-900">call us directly at {BUSINESS.phone}</a>.
              </p>
            )}

            <p className="mt-4 text-center text-xs text-brand-slate leading-relaxed">
              Your details are kept private and used only to respond to your enquiry.
            </p>
          </div>
        </div>

      </main>
        {/* Trust Signals Section */}
        <div className="bg-white pt-8 pb-16">
          <TrustGrid />
        </div>
      </div>
  )
}

export default ContactPage
