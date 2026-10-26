import React, { useState, useRef } from 'react';
import Hero from '../../components/Hero';
import EngagementModel from '../../components/EngagementModel';
import DataArchitectureGallery from '../../components/DataArchitectureGallery';
import Testimonials from '../../components/Testimonials';
import HappyClients from '../../components/HappyClients';
import { Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import './home.css';

const Home: React.FC = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: '' });

        if (!formRef.current) return;

        try {
            const values = Object.fromEntries(new FormData(formRef.current).entries());
            const response = await fetch('https://formsubmit.co/ajax/elshaddai.cloud@hotmail.com', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name: values.user_name,
                    email: values.user_email,
                    subject: values.subject,
                    message: values.message,
                    _replyto: values.user_email,
                    _subject: `Website inquiry: ${values.subject || 'General'}`,
                }),
            });
            const result = await response.json();
            const accepted = result.success === true || result.success === 'true' || result.ok === true;
            if (!response.ok || !accepted) throw new Error('Email delivery service did not accept the message.');
            setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
            formRef.current.reset();
        } catch {
            setStatus({ type: 'error', message: 'Failed to send message. Please try again later or contact us directly.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home-page bg-[#24252A] min-h-screen text-slate-100">
            <Hero />

            <DataArchitectureGallery />

            {/* Engagement Model Section with reference image gradients */}
            <EngagementModel />

            <Testimonials />
            <HappyClients />

            {/* Contact Section */}
            <section id="contact" className="py-24 bg-[#24252A] scroll-mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-8">Let's build something <br />extraordinary.</h2>
                            <p className="text-slate-400 text-lg mb-12">
                                Ready to transform your legacy systems or migrate to the cloud? Our architects are ready to design your roadmap.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-rose-400">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 uppercase tracking-widest">Email Us</p>
                                        <p className="text-white font-bold">elshaddai.cloud@hotmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 uppercase tracking-widest">Call Us</p>
                                        <p className="text-white font-bold">+91-7358718587</p>

                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-emerald-400">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 uppercase tracking-widest">Global HQ</p>
                                        <p className="text-white font-bold">EL-shaddai Cloud Solutions Pvt Ltd</p>
                                        <p className="text-white font-bold">Vencode, near Karungal Town, Kanyakumari District.</p>
                                        <p className="text-white font-bold">Tamil Nadu, South India.</p>
                                        <p className="text-white font-bold">Pin 629171</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-8 lg:p-12 rounded-[40px] border-white/10">
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">Name</label>
                                        <input
                                             name="user_name"
                                            required
                                            type="text"
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">Work Email</label>
                                        <input
                                            name="user_email"
                                            required
                                            type="email"
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500"
                                            placeholder="john@company.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Subject</label>
                                    <select
                                        name="subject"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500"
                                    >
                                        <option value="Cloud Migration">Cloud Migration</option>
                                        <option value="Agentic AI Consulting">Agentic AI Consulting</option>
                                        <option value="Full Stack Development">Full Stack Development</option>
                                        <option value="Legacy Modernization">Legacy Modernization</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Message</label>
                                    <textarea
                                        name="message"
                                        required
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose-500 h-32"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>
                                {status.message && (
                                    <div className={`p-4 rounded-xl ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                                        {status.message}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#BE123C] hover:bg-rose-700 text-white py-4 rounded-xl font-bold transition-all shadow-xl shadow-rose-900/20 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Inquiry'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
