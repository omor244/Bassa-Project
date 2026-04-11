import React from 'react';

const AboutStory = () => {
    return (
        <main className="min-h-screen bg-white">
            {/* 1. Professional Page Header */}
            <div className="bg-slate-50 border-b border-slate-100 py-16 md:py-24">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
                        About <span className="text-[#26bba4]">BASSA</span>
                    </h1>
                    <div className="h-1.5 w-24 bg-[#26bba4] mx-auto rounded-full mb-6" />
                    <p className="max-w-3xl mx-auto text-lg text-slate-600 font-light leading-relaxed">
                        A non-political, non-profit socio-cultural organization dedicated to
                        promoting Bengali culture and supporting the Bangladeshi community in South Australia.
                    </p>
                </div>
            </div>

            {/* 2. Our Story / Journey Section (Split Layout) */}
            <section className="py-20">
                <div className="container mx-auto px-6 lg:px-24">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Image Side */}
                        <div className="w-full lg:w-1/2">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-[#26bba4] rounded-2xl blur-lg opacity-10 group-hover:opacity-20 transition duration-500" />
                                <img
                                    src="https://bassa.net.au/wp-content/uploads/2024/11/Election-2024.png"
                                    alt="BASSA Community Gathering"
                                    className="relative rounded-2xl shadow-xl w-full h-[400px] object-cover"
                                />
                                {/* Overlay badge for legacy */}
                                <div className="absolute -bottom-6 -right-6 bg-[#26bba4] text-white p-6 rounded-xl shadow-2xl hidden md:block">
                                    <p className="text-3xl font-black">30+</p>
                                    <p className="text-xs uppercase font-bold tracking-widest">Years of Legacy</p>
                                </div>
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="w-full lg:w-1/2 space-y-6">
                            <h2 className="text-3xl font-bold text-slate-900">The Journey of BASSA</h2>
                            <div className="h-1 w-16 bg-[#26bba4]" />

                            <div className="space-y-4 text-slate-600 leading-relaxed">
                                <p>
                                    Established in 1984 by five pioneer Bangladeshi families in Adelaide,
                                    the Bangladesh Australia Society of South Australia (BASSA) is the eldest ethnic
                                    community organization in the region.
                                </p>
                                <p>
                                    For over three decades, BASSA has served as a vital information gateway,
                                    offering practical help to newcomers and visitors while promoting social,
                                    cultural, and economic welfare.
                                </p>
                                <p>
                                    Adelaide Bangla School stands as one of our proudest achievements,
                                    actively promoting cultural diversity and harmony both within and
                                    outside our community.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Governance & Constitution (Professional Cards) */}
            <section className="py-16 bg-slate-50">
                <div className="container mx-auto px-6 lg:px-24">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Governance Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-green-100 text-[#26bba4] flex items-center justify-center text-sm">01</span>
                                Funding & Management
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                BASSA is funded mainly through yearly membership subscriptions and
                                occasional grants from the Government of South Australia. The Executive
                                Committee (EC) is the sole administrator elected biyearly by our members.
                            </p>
                        </div>

                        {/* Constitution Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-green-100 text-[#26bba4] flex items-center justify-center text-sm">02</span>
                                Constitution
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                Our foundation is built on a solid legal framework. The BASSA constitution
                                was approved in 1984 and was recently amended in the General Meeting
                                held on 27 March 2005.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutStory;