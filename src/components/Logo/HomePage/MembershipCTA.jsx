import React from 'react';
import { Download } from 'lucide-react';
import { Link } from 'react-router';

export default function MembershipCTA() {
    return (
        <section className="w-full">
            <div className="bg-gradient-to-r from-[#16a34a] via-[#15803d] to-[#14532d] py-10 px-6 md:px-12 lg:px-24">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Left Side: Text */}
                    <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight text-center md:text-left">
                        Be a part of BASSA, Become a member <span className="ml-2">→</span>
                    </h2>

                    {/* Right Side: Download Button */}
                    <Link
                        to="https://bassa.net.au/wp-content/uploads/2021/11/Membership%20Form.pdf" // Update with your actual file path
                        target='_blank'

                        className="group flex items-center gap-2 bg-white text-[#16a34a] font-bold py-3 px-8 rounded shadow-lg transition-all duration-300 hover:bg-slate-100 hover:scale-105 active:scale-95 uppercase tracking-wider text-sm"
                    >
                        <Download size={18} className="group-hover:animate-bounce" />
                        Download
                    </Link>

                </div>
            </div>
        </section>
    );
}