

export default function JourneySection() {
    return (
        <section className="py-16 px-20 bg-slate-50">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex flex-col lg:flex-row items-center gap-12">

                    {/* Left Side: Image with shadow and rounded corners */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#26bba4] to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <img
                                src="https://i.ibb.co.com/HfnBD7ys/Whats-App-Image-2021-11-09-at-6-21-13-PM-1-600x397.jpg"
                                alt="BASA Event"
                                className="relative rounded-lg shadow-2xl w-full object-cover h-[300px] md:h-[450px]"
                            />
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="w-full lg:w-1/2 space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
                                Journey of <span className="text-[#26bba4]">BASSA</span>
                            </h2>
                            <div className="h-1 w-20 bg-[#26bba4]" />
                        </div>

                        <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                            <p>
                                It is our pleasure to welcome you to the <span className="font-semibold text-slate-800">Bangladesh Australia Society of South Australia (BASSA)</span> website.
                                BASSA is one of the eldest ethnic community organizations in South Australia and it is the oldest Bengali community organization in Australia.
                            </p>

                            <p>
                                Since 1984, BASSA has served as the information gateway on all aspects of the growing Bangladeshi community in South Australia offering practical help to Bangladeshi people new to Adelaide.
                                It provides the opportunity for immigrants, visitors, students and anyone who are new to South Australia.
                            </p>
                        </div>

                        {/* Optional: Add a 'Read More' or 'Our History' button to make it interactive */}
                        <div className="pt-4">
                            <button className="text-[#26bba4] font-bold flex items-center gap-2 hover:underline group">
                                Learn more about our history
                                <span className="transform transition-transform group-hover:translate-x-1">→</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}