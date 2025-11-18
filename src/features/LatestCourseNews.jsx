import React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import latestNews from "./latestNews";


const LatestCourseNews = () => {

<LatestCourseNews latestNews={latestNews}></LatestCourseNews>

  return (
    <section className="py-20 bg-gradient-to-br from-[#f3f7ff] to-[#e8f9f6] dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            🚀 Latest News & Updates
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-3 max-w-2xl mx-auto text-lg">
            Explore newly launched courses, trending learning topics, and academic announcements.
          </p>
        </div>

        {/* News List */}
        <div className="flex flex-col gap-8">
          {latestNews?.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col lg:flex-row items-center gap-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden relative"
            >
              {/* Thumbnail */}
              <div className="w-full lg:w-72 h-48 lg:h-full shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col p-6 flex-grow">

                {/* Category Chip */}
                <span className="px-3 py-1 bg-[#11b2a2]/10 text-[#11b2a2] text-xs font-semibold rounded-full w-max mb-3">
                  {item.category}
                </span>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-[#11b2a2] transition">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 mt-3 leading-relaxed">
                  {item.description.slice(0, 140)}...
                </p>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-between">

                  {/* Date */}
                  <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar size={18} /> {item.date}
                  </span>

                  {/* Read More with Animation */}
                  <button className="text-[#11b2a2] font-semibold flex items-center gap-2 group-hover:translate-x-1 transition-all">
                    Read More
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LatestCourseNews;
