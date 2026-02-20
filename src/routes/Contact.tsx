import { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!form.name.trim()) errs.name = 'Name is required';
        if (!form.email.trim()) errs.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
        if (!form.subject.trim()) errs.subject = 'Subject is required';
        if (!form.message.trim()) errs.message = 'Message is required';
        else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
        return errs;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length === 0) {
            setSent(true);
            setForm({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setSent(false), 5000);
        }
    };

    const inputClass = (field: string) =>
        `w-full px-4 py-3.5 rounded-xl bg-white/5 border text-sm text-white placeholder-slate-500 outline-none transition-all ${errors[field] ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-emerald-500/50'
        }`;

    return (
        <main className="pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-5xl sm:text-6xl font-black text-white mb-4">
                        Get in <span className="text-gradient">Touch</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Questions, partnerships, or just want to say hey? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass rounded-2xl p-6">
                            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
                            <div className="space-y-5">
                                <a href="mailto:hello@pulsefuel.com" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition">
                                        <Mail className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase tracking-wider">Email</p>
                                        <p className="text-white text-sm font-medium">hello@pulsefuel.com</p>
                                    </div>
                                </a>
                                <a href="tel:+13105550144" className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition">
                                        <Phone className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase tracking-wider">Phone</p>
                                        <p className="text-white text-sm font-medium">+1 310-555-0144</p>
                                    </div>
                                </a>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase tracking-wider">Address</p>
                                        <p className="text-white text-sm font-medium">1200 Energy Blvd, Los Angeles, CA 90015</p>
                                    </div>
                                </div>
                                <a
                                    href="https://instagram.com/pulsefuel"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition">
                                        <Instagram className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs uppercase tracking-wider">Instagram</p>
                                        <p className="text-white text-sm font-medium">@pulsefuel</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="glass rounded-2xl p-6">
                            <h3 className="text-white font-bold text-lg mb-4">Business Hours</h3>
                            <div className="space-y-2">
                                {[
                                    { day: 'Mon – Fri', hours: '9:00 AM – 6:00 PM PST' },
                                    { day: 'Saturday', hours: '10:00 AM – 4:00 PM PST' },
                                    { day: 'Sunday', hours: 'Closed' },
                                ].map(h => (
                                    <div key={h.day} className="flex justify-between text-sm">
                                        <span className="text-slate-400">{h.day}</span>
                                        <span className="text-white font-medium">{h.hours}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div className="lg:col-span-3">
                        <div className="glass rounded-2xl p-8">
                            {sent ? (
                                <div className="text-center py-12 animate-fade-in">
                                    <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                                    <h3 className="text-white font-bold text-2xl mb-2">Message Sent!</h3>
                                    <p className="text-slate-400">We'll get back to you within 24 hours. Stay charged! ⚡</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} id="contact-form" className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">Name</label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                placeholder="Your name"
                                                value={form.name}
                                                onChange={e => setForm({ ...form, name: e.target.value })}
                                                className={inputClass('name')}
                                            />
                                            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                        </div>
                                        <div>
                                            <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">Email</label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                placeholder="you@email.com"
                                                value={form.email}
                                                onChange={e => setForm({ ...form, email: e.target.value })}
                                                className={inputClass('email')}
                                            />
                                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">Subject</label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            placeholder="What's this about?"
                                            value={form.subject}
                                            onChange={e => setForm({ ...form, subject: e.target.value })}
                                            className={inputClass('subject')}
                                        />
                                        {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                                    </div>
                                    <div>
                                        <label className="text-slate-400 text-xs uppercase tracking-wider mb-2 block">Message</label>
                                        <textarea
                                            id="contact-message"
                                            rows={5}
                                            placeholder="Tell us more..."
                                            value={form.message}
                                            onChange={e => setForm({ ...form, message: e.target.value })}
                                            className={`${inputClass('message')} resize-none`}
                                        />
                                        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                                    </div>
                                    <button
                                        type="submit"
                                        id="contact-submit"
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                                    >
                                        <Send className="w-4 h-4" />
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
