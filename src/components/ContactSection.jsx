import React, { useState, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Copy, Check, Send, MapPin, Sparkles } from 'lucide-react';
import { sounds } from './AudioEffects';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9z" />
  </svg>
);

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formDataState, setFormDataState] = useState({
    name: '',
    email: '',
    message: ''
  });

  const formRef = useRef(null);

  // Exact Google Form Action & Entry IDs
  const GOOGLE_FORM_ACTION_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeNeKUM9eDp2AMGUTYCb2WQ13ndHLGsB6ld912O_lPMZBswKQ/formResponse";
  const ENTRY_NAME = "entry.903028177";
  const ENTRY_EMAIL = "entry.124589929";
  const ENTRY_MESSAGE = "entry.1842875869";

  const copyEmail = () => {
    sounds.playClick();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e) => {
    setFormDataState({
      ...formDataState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sounds.playClick();
    setIsSubmitting(true);

    // Silent Background Submission to Google Form via hidden iframe target
    if (formRef.current) {
      formRef.current.submit();
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormDataState({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 6000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-[#07080c] text-white relative">
      
      {/* Hidden Target iFrame for Silent Background Submission to Google Form */}
      <iframe
        name="hidden_google_form_iframe"
        id="hidden_google_form_iframe"
        style={{ display: 'none' }}
        title="Hidden Google Form Submit Target"
      />

      {/* Hidden Real Form for Google Form POST */}
      <form
        ref={formRef}
        action={GOOGLE_FORM_ACTION_URL}
        method="POST"
        target="hidden_google_form_iframe"
        className="hidden"
      >
        <input type="hidden" name={ENTRY_NAME} value={formDataState.name} />
        <input type="hidden" name={ENTRY_EMAIL} value={formDataState.email} />
        <input type="hidden" name={ENTRY_MESSAGE} value={formDataState.message} />
      </form>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Contact Details */}
          <div>
            <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
              // LET'S CONNECT & COLLABORATE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              GET IN TOUCH
            </h2>
            <p className="text-white/70 text-sm mt-3 leading-relaxed">
              I am currently open to software development opportunities, full-stack projects, and technical consulting roles. Send a direct message using the form.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-mono text-white/50">DIRECT EMAIL</p>
                    <p className="text-sm font-bold text-white truncate">{personalInfo.email}</p>
                  </div>
                </div>

                <button
                  onClick={copyEmail}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400 text-xs font-mono text-white flex items-center gap-2 transition-all shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      COPIED!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-cyan-400" />
                      COPY
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-white/50">LOCATION</p>
                  <p className="text-sm font-bold text-white">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div className="flex items-center gap-4 mt-8">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all flex items-center gap-2 text-xs font-mono"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub Profile
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all flex items-center gap-2 text-xs font-mono"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>

          </div>

          {/* Right Column - Custom Native Portfolio UI Form */}
          <div className="bg-[#0e1222] border border-white/10 rounded-2xl p-6 sm:p-8 relative shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Send className="w-5 h-5 text-cyan-400" />
              Send a Message
            </h3>

            {formSubmitted ? (
              <div className="p-8 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-center space-y-3 animate-in fade-in zoom-in duration-300">
                <div className="w-12 h-12 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center mx-auto border border-cyan-400/40">
                  <Check className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="font-extrabold text-white text-xl">Message Sent Successfully!</h4>
                <p className="text-white/70 text-xs font-mono leading-relaxed">
                  Thank you for reaching out. Your inquiry has been submitted and Dileep will get back to you shortly!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1.5">YOUR NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={formDataState.name}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Sarah Connor / Recruiter"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-all focus:bg-white/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1.5">RECRUITER EMAIL ADDRESS</label>
                  <input
                    type="email"
                    name="email"
                    value={formDataState.email}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. sarah@techcorp.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-all focus:bg-white/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/70 mb-1.5">MESSAGE OR INQUIRY</label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formDataState.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Hi Dileep, we are interested in your Java development and technical sales background..."
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-400 text-white text-sm outline-none transition-all focus:bg-white/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-amber-500 hover:from-cyan-300 hover:to-amber-400 text-black font-extrabold text-sm tracking-wider shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.7)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>SENDING MESSAGE...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-black" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
