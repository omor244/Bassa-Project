import LatestNews from "@/components/Logo/HomePage/LatestNews";


const NewsPage = () => {
    return (
        <main className="min-h-screen bg-white">
            {/* Professional Title Header */}
            <div className="bg-slate-50 border-b border-slate-100 py-16 md:py-24">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
                        News & <span className="text-[#26bba4]">Events</span>
                    </h1>
                    <div className="h-1.5 w-24 bg-[#26bba4] mx-auto rounded-full mb-6" />
                    <p className="max-w-2xl mx-auto text-lg text-slate-600 font-light leading-relaxed">
                        Stay updated with the latest happenings, community announcements,
                        and upcoming cultural celebrations within the BASSA community.
                    </p>
                </div>
            </div>

            {/* Content Section */}
            <div className="pb-12 mt-[-80px] px-22">
              <LatestNews/>
            </div>

            {/* Newsletter or Archive Section (Optional) */}
            {/* <div className="bg-[#26bba4] py-12">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <h2 className="text-2xl font-bold text-white">
                        Want to stay in the loop?
                    </h2>
                    <div className="flex w-full md:w-auto gap-2">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="px-4 py-3 rounded-l-md w-full md:w-64 focus:outline-none"
                        />
                        <button className="bg-slate-900 text-white px-6 py-3 rounded-r-md font-bold hover:bg-slate-800 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div> */}
        </main>
    );
};

export default NewsPage;