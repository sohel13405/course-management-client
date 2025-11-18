import React from "react";
import { GraduationCap, Monitor, Award, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Images & Floating Card */}
        <div className="relative flex flex-col sm:flex-row items-center gap-6">

          {/* Image 1 */}
          <img
            src="https://i.ibb.co.com/fYq4vHVW/robotic.png"
            alt="Students"
            className="w-64 sm:w-72 lg:w-72 rounded-xl shadow-lg object-cover"
          />

          {/* Image 2 */}
          <img
            src="https://i.ibb.co.com/yFyG2Gsj/tech.png"
            alt="Learning"
            className="w-64 sm:w-72 lg:w-72 rounded-xl shadow-lg object-cover mt-6 sm:mt-0"
          />

          {/* Floating Success Card */}
          <div className="absolute bottom-[-20px] left-4 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 w-64 border border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-900 dark:text-white">
              Congratulations <span className="text-green-500">✔</span>
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Your admission is successfully confirmed.
            </p>

            {/* Floating Icon */}
            <div className="absolute -bottom-5 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg">
              <ShieldCheck size={22} />
            </div>
          </div>
        </div>

        {/* Right — Text Content */}
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Your Course Management Platform
          </h1>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
            Manage your courses, stay updated with academic programs, and explore learning opportunities — all in one place.
          </p>

          {/* Programs List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                <GraduationCap size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Undergraduate
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Onsite
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                <Award size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Post Graduate
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Online + Onsite
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-cyan-100 text-cyan-600 rounded-xl">
                <GraduationCap size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Graduate
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Online + Onsite
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                <Monitor size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Online Courses
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Coming soon...
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition">
            More about us
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
