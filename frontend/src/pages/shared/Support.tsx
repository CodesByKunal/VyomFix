import React, { useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Send, Mail, Phone, AlertCircle } from 'lucide-react';

const Support: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string | null }>({ type: null, message: null });
  const { isDark } = useAppSelector((s) => s.theme);

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const isFormValid = name.trim() && email.trim() && subject.trim() && message.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    setSending(true);
    setStatus({ type: null, message: null });

    const payload = { name, email, subject, message };

    try {
      const resp = await fetch('/api/support/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (resp.ok) {
        setStatus({ type: 'success', message: '✓ Message sent successfully! We\'ll get back to you soon.' });
        resetForm();
        setTimeout(() => setStatus({ type: null, message: null }), 5000);
      } else {
        const mailto = `mailto:support@yourorg.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`
        )}`;
        window.location.href = mailto;
        setStatus({ type: 'success', message: 'Opened email client. Please send your message.' });
      }
    } catch (err) {
      const mailto = `mailto:support@yourorg.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;
      window.location.href = mailto;
      setStatus({ type: 'success', message: 'Opened email client. Please send your message.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="max-w-3xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="flex justify-center mb-4">
            <div className={`p-3 rounded-2xl ${isDark ? 'bg-indigo-600/10 border border-indigo-600/20' : 'bg-indigo-100/50 border border-indigo-200'}`}>
              <Mail className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Get Support</h1>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>We're here to help. Send us a message and we'll respond within 24 hours.</p>
        </div>

        {/* Main Form Card */}
        <div className={`rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-sm ${isDark ? 'bg-gray-900/80 border border-gray-800/50 shadow-black/50' : 'bg-white/80 border border-gray-100 shadow-indigo-100/50'}`}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Full Name <span className="text-red-500">*</span></label>
                <input
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 ${isDark ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:ring-offset-gray-900' : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-offset-white'}`}
                />
              </div>
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Email Address <span className="text-red-500">*</span></label>
                <input
                  required
                  placeholder="you@company.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 ${isDark ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:ring-offset-gray-900' : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-offset-white'}`}
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Subject <span className="text-red-500">*</span></label>
              <input
                required
                placeholder="How can we assist you?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 ${isDark ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:ring-offset-gray-900' : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-offset-white'}`}
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Message <span className="text-red-500">*</span></label>
              <textarea
                required
                placeholder="Please describe your issue or question in detail..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={7}
                className={`w-full px-4 py-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 resize-none ${isDark ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500 focus:ring-offset-gray-900' : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-offset-white'}`}
              />
            </div>

            {/* Status Message with Auto-dismiss */}
            {status.message && (
              <div className={`flex items-start gap-3 p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 ${status.type === 'success' ? isDark ? 'bg-green-900/20 border-green-800/50' : 'bg-green-50 border-green-200' : isDark ? 'bg-red-900/20 border-red-800/50' : 'bg-red-50 border-red-200'}`}>
                <div className={`flex-shrink-0 mt-0.5 ${status.type === 'success' ? isDark ? 'text-green-400' : 'text-green-600' : isDark ? 'text-red-400' : 'text-red-600'}`}>
                  <AlertCircle className="h-5 w-5" />
                </div>
                <p className={`text-sm font-medium ${status.type === 'success' ? isDark ? 'text-green-300' : 'text-green-700' : isDark ? 'text-red-300' : 'text-red-700'}`}>{status.message}</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="submit"
                disabled={sending || !isFormValid}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${sending || !isFormValid ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:scale-105'} bg-gradient-to-r from-indigo-600 to-blue-600 text-white`}
              >
                <Send className="h-4 w-4" />
                {sending ? 'Sending…' : 'Send Message'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const mailto = `mailto:support@yourorg.com?subject=${encodeURIComponent(subject || 'Support Request')}&body=${encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\n\n${message}`
                  )}`;
                  window.location.href = mailto;
                }}
                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${isDark ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700'}`}
              >
                <Mail className="h-4 w-4" />
                Open Email Client
              </button>
            </div>
          </form>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`rounded-2xl p-6 transition-all hover:shadow-lg ${isDark ? 'bg-gray-800/50 border border-gray-700/50 hover:border-indigo-600/50' : 'bg-indigo-50/50 border border-indigo-100/50 hover:border-indigo-300'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-indigo-600/10">
                <Mail className="h-5 w-5 text-indigo-600" />
              </div>
              <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Email</span>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>support@yourorg.com</p>
          </div>
          <div className={`rounded-2xl p-6 transition-all hover:shadow-lg ${isDark ? 'bg-gray-800/50 border border-gray-700/50 hover:border-blue-600/50' : 'bg-blue-50/50 border border-blue-100/50 hover:border-blue-300'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-blue-600/10">
                <Phone className="h-5 w-5 text-blue-600" />
              </div>
              <span className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Phone</span>
            </div>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>+1 (555) 000-0000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
