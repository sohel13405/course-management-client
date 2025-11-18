import { Facebook, Instagram, Twitter, Linkedin, Send } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="relative bg-gray-900 text-gray-300 pt-20 pb-10 overflow-hidden">

      {/* Abstract Background Lines */}
      <div className="absolute inset-0 opacity-70 pointer-events-none">
        <img 
          src="https://i.ibb.co.com/NnQkrYBZ/footercover.png"
          alt="bg"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* 1️⃣ Brand */}
        <div>
         <div className="flex items-center justify-center gap-5">
         <img className="w-20 h-20" src="https://i.ibb.co.com/twGz0jyb/logo.png" alt="" />
          <h2 className="text-xl font-extrabold text-white mb-3 tracking-wide">
            Course Management System
          </h2>
         </div>
          <p className="text-gray-400 leading-relaxed">
            Your trusted platform for learning modern technologies, skill development, 
            and career growth.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-5">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="https://www.facebook.com/s.13405/"
                className="w-10 h-10 flex items-center justify-center rounded-full 
                bg-white/10 backdrop-blur-md hover:bg-[#11b2a2] hover:text-white 
                transition-all duration-300 cursor-pointer"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">

            <Link to='/'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">Home</li></Link>

            <Link to='/myEnrolledCourses'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">My Enrolled Courses</li></Link>
            
            <Link to='/myCreatedCourse'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">My Created Course</li></Link>

            <Link to='/addCourses'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">Add Courses</li></Link>

            <Link to='/about'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">About</li></Link>

            <Link to='/contact'><li className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer">Contact</li></Link>

          </ul>
        </div>

        {/* 3️⃣ Categories */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Top Categories</h3>
          <ul className="space-y-2">
            {["Web Development", "UI/UX Design", "Digital Marketing", "Data Science", "Cloud Computing"].map(
              (item, i) => (
                <li
                  key={i}
                  className="hover:text-[#11b2a2] hover:translate-x-1 transition duration-300 cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* 4️⃣ Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Stay Updated</h3>
          <p className="text-gray-400 mb-4">
            Subscribe to get the latest courses & updates.
          </p>

          <div className="flex items-center bg-white/10 backdrop-blur-lg rounded-xl p-1">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-white px-3 py-2 outline-none placeholder-gray-400"
            />
            <button className="p-3 bg-[#11b2a2] hover:bg-[#0e8e82] text-white rounded-lg transition">
              <Send size={18} />
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-16 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Course Management System — All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
