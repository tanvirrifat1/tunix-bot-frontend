'use client';

import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Bot,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useCreateContactMutation } from '@/redux/api/contactApi';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(''); // Optional
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createContact, { isLoading }] = useCreateContactMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      await createContact({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        message: message.trim(),
      }).unwrap();
      setSubmitted(true);
    } catch (err) {
      const apiMessage =
        err && typeof err === 'object' && 'data' in err
          ? (err.data as { message?: string } | undefined)?.message
          : undefined;
      const isNetworkError =
        err && typeof err === 'object' && 'status' in err && err.status === 'FETCH_ERROR';
      setErrorMessage(
        isNetworkError
          ? 'A network error occurred. Please try again or message us on WhatsApp.'
          : apiMessage || 'Failed to send your message. Please try again.'
      );
    }
  };

  const handleSendAnother = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/70 border border-indigo-800/60 text-indigo-300 text-xs font-semibold">
          <MessageCircle className="h-3.5 w-3.5 text-indigo-400" />
          <span>Customer & Order Support</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Contact Zovion Tech
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed">
          Have a question about robot behaviors, compatibility, or an existing order? We are here to help. Instant WhatsApp chat is available every day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Quick Channels & WhatsApp */}
        <div className="lg:col-span-5 space-y-6">
          {/* Prominent WhatsApp Card */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-[var(--surface)] to-[var(--surface-2)] dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-950 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                  Fastest Response
                </span>
                <h3 className="text-lg font-bold text-white">Official WhatsApp Desk</h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Message our robotics specialists directly on WhatsApp for instant order confirmation, video demonstrations, and product guidance.
            </p>

            <a
              href="https://wa.me/8801904482088?text=Hello%20Zovion%20Tech!%20I%20have%20an%20inquiry%20regarding%20your%20desk%20robots."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4 fill-slate-950" />
              <span>Open WhatsApp Support (+880 1904-482088)</span>
            </a>
          </div>

          {/* Details Card */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 text-xs text-slate-300">
            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Email Support</strong>
                <span>support@zoviontech.com</span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
              <Clock className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Operating Hours</strong>
                <span>Everyday: 9:00 AM – 10:00 PM (Local Time)</span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-slate-800">
              <MapPin className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Robotics Lab & Dispatch Hub</strong>
                <span>Zovion Tech Center, Sector 4, Uttara, Dhaka 1230</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Bot className="h-5 w-5 text-indigo-400" />
            Send Us an Inquiry Message
          </h2>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 text-center space-y-3">
              <CheckCircle className="h-10 w-10 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Message Received!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Thank you, {name || 'Customer'}. Our team will get back to your phone ({phone}) shortly.
              </p>
              <button
                type="button"
                onClick={handleSendAnother}
                className="mt-2 text-xs text-indigo-400 underline font-semibold"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-200">
                    Email Address
                  </label>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    Optional
                  </span>
                </div>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-1">
                  Your Question or Requirement
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-xs text-rose-200 flex items-start gap-2"
                >
                  <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-5 rounded-xl font-bold text-xs bg-indigo-500 hover:bg-indigo-400 text-slate-950 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{isLoading ? 'Sending...' : 'Submit Inquiry (No Account Needed)'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
