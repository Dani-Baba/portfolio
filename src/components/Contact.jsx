import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

function Contact({ darkMode }) {
  const SERVICE_ID = "service_8n3gfk6";     
  const TEMPLATE_ID = "template_mqkc23q";   
  const PUBLIC_KEY = "MlFQucTwfRlyOU9WP";    

  const formRef = useRef();
  const [status, setStatus] = useState({ success: false, error: false, loading: false });

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus({ success: false, error: false, loading: true });

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
        console.log('Email successfully sent!', result.text);
        setStatus({ success: true, error: false, loading: false });
        e.target.reset(); 
      }, (error) => {
        console.error('Email sending failed...', error.text);
        setStatus({ success: false, error: true, loading: false });
      });
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 max-w-3xl mx-auto relative overflow-hidden">
      {/* Background Cyber Glow */}
      <div className="absolute bottom-0 right-10 w-64 h-64 bg-linear-to-tr from-cyan-500/5 to-transparent blur-[120px] pointer-events-none"></div>

      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight inline-block relative group">
          <span 
            style={{
              backgroundImage: "linear-gradient(to right, #22d3ee, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            }}
            className="font-sans"
          >
            Get In Touch
          </span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-500 group-hover:w-full"></span>
        </h2>
        <p className={`text-sm md:text-base font-semibold font-sans mt-3 tracking-wide ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Have a project in mind or want to collaborate? Drop a message!
        </p>
      </div>

      {/* Contact Form Card */}
      <div className={`w-full border rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl relative ${
        darkMode ? 'bg-slate-950/90 border-slate-800/60 shadow-black/50' : 'bg-white border-slate-200/80 shadow-slate-200'
      }`}>
        <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
          {/* Name Field */}
          <div>
            <label className={`block text-xs font-mono font-bold tracking-widest uppercase mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Your Name
            </label>
            <input
              type="text"
              name="from_name" 
              required
              placeholder="Enter Your Name"
              className={`w-full border focus:border-cyan-500/50 rounded-xl px-4 py-3 focus:outline-none transition-colors font-sans text-sm md:text-base ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-200 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Email Field */}
          <div>
            <label className={`block text-xs font-mono font-bold tracking-widest uppercase mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Email Address
            </label>
            <input
              type="email"
              name="reply_to" 
              required
              placeholder="abc@example.com"
              className={`w-full border focus:border-cyan-500/50 rounded-xl px-4 py-3 focus:outline-none transition-colors font-sans text-sm md:text-base ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-200 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* Message Field */}
          <div>
            <label className={`block text-xs font-mono font-bold tracking-widest uppercase mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Message
            </label>
            <textarea
              name="message" 
              required
              rows="5"
              placeholder="Tell me about your project specs..."
              className={`w-full border focus:border-cyan-500/50 rounded-xl px-4 py-3 focus:outline-none transition-colors font-sans text-sm md:text-base resize-none ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-200 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status.loading}
            style={{
              backgroundImage: "linear-gradient(to right, #06b6d4, #2563eb)"
            }}
            className="w-full text-slate-950 font-mono font-bold text-sm tracking-widest py-3.5 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {status.loading ? "LAUNCHING MSG..." : "SEND MESSAGE →"}
          </button>
        </form>

        {/* Dynamic Success/Error Alerts */}
        {status.success && (
          <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 font-sans text-sm text-center">
            ✔ Message transmitted successfully! Check your Gmail inbox.
          </div>
        )}

        {status.error && (
          <div className="mt-4 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 font-sans text-sm text-center">
            ❌ Transmission failed. Check your console or network connection.
          </div>
        )}
      </div>
    </section>
  );
}

export default Contact;