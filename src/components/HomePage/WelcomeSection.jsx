

export default function WelcomeSection() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 text-center">
                {/* Section Heading */}
                <div className="mb-8 flex flex-col items-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        Welcome to <span className="text-[#26bba4]">BASSA</span>
                    </h2>
                    {/* Decorative Divider */}
                    <div className="h-1.5 w-24 bg-[#26bba4] rounded-full" />
                </div>

                {/* Section Content */}
                <div className="max-w-5xl mx-auto">
                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light text-pretty">
                        The <span className="font-semibold text-slate-800">Bangladesh Australia Society of South Australia Incorporated (BASSA)</span> is
                        a non-political, non-profit socio-cultural organization established in 1984 at
                        Adelaide, South Australia. Since then, BASSA established itself as an integral
                        part of the South Australia multicultural community representing Bangladeshi
                        nationals or once nationals by promoting social, cultural, religious and
                        economic welfare.
                    </p>

                    <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed font-light text-pretty">
                        For more than three decades, BASSA has been a strong participant in South
                        Australia's multicultural events. <span className="italic">Adelaide Bangla School</span> is one of the
                        many ways BASSA has actively promoted cultural diversity and harmony within
                        and outside the Bangladeshi community in the diverse Adelaide multicultural environments.
                    </p>
                </div>
            </div>
        </section>
    );
}