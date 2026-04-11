
import Logo from '@/components/Logo/Logo';
import { Mail, MapPin, Send } from 'lucide-react';
import React from 'react';
import { FaFacebook, FaYoutube } from 'react-icons/fa';
import { FaLinkedin, FaTwitter } from 'react-icons/fa6';
import { Link } from 'react-router';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    // Define your social links here for easy updates
    const socialLinks = [
        { icon: FaFacebook, href: "https://www.facebook.com/groups/808564276164579", label: "Facebook" },
        { icon: FaTwitter, href: "#", label: "Twitter" },
        { icon: FaLinkedin, href: "#", label: "LinkedIn" },
        { icon: FaYoutube, href: "#", label: "YouTube" },
        { icon: Send, href: "#", label: "Telegram" },
    ];

    return (
        <footer className="bg-white pt-16 pb-8 border-t border-slate-100">
            <div className="container mx-auto px-6 lg:px-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Logo & About */}
                    <div className="flex flex-col space-y-4 items-center md:items-start text-center md:text-left">
                        <Logo />
                        <p className="text-slate-600 text-sm font-medium leading-relaxed max-w-[200px]">
                            The Bangladesh Australia Society of South Australia
                        </p>

                        {/* Updated Social Icons Bar */}
                        <div className="flex justify-center gap-6 mt-4">
                            {socialLinks.map((social, i) => (
                                <Link
                                    key={i}
                                    to={social.href}
                                    target="_blank" // Opens in new tab
                                    rel="noopener noreferrer" // Security best practice
                                    className="text-slate-400 hover:text-[#26bba4] transition-colors duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* ... Rest of your Quick Links and Contact sections remain the same ... */}

                    {/* Quick Links 1 */}
                    <div>
                        <h4 className="text-slate-900 font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-slate-500 text-sm">
                            {["Department of Home Affairs", "Services Australia", "The University of Adelaide", "The University of South Australia"].map((link) => (
                                <li key={link} className="hover:text-[#26bba4] transition-colors">
                                    <Link href="/">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links 2 */}
                    <div>
                        <h4 className="text-slate-900 font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-slate-500 text-sm">
                            {["Flinders University", "RAH | Royal Adelaide Hospital", "Real Estate & Homes for Sale"].map((link) => (
                                <li key={link} className="hover:text-[#26bba4] transition-colors">
                                    <Link href="/">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h4 className="text-slate-900 font-bold text-lg mb-6">Contact Us</h4>
                        <div className="space-y-4 text-slate-500 text-sm">
                            <div className="flex items-start gap-3 justify-center md:justify-start">
                                <Mail size={18} className="text-[#26bba4] shrink-0" />
                                <div>
                                    <p className="font-semibold text-slate-700">Email</p>
                                    <p>general.secretary@bassa.net.au</p>
                                    <p>bangla.school@bassa.net.au</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 justify-center md:justify-start">
                                <MapPin size={18} className="text-[#26bba4] shrink-0" />
                                <div>
                                    <p className="font-semibold text-slate-700">Postal Address</p>
                                    <p>PO BOX 43, GREENACRES SA 5086, AUSTRALIA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright Bar */}
                <div className="border-t border-slate-100 pt-8 text-center">
                    <p className="text-slate-400 text-xs md:text-sm">
                        Copyright © {currentYear} <span className="font-semibold text-slate-600 uppercase tracking-tight">BASSA</span>.
                        Powered by <span className="text-slate-600"> CIT |Creators Information Technologies|</span>.
                    </p>
                </div>
            </div>
        </footer>
    );
}