import React, { } from 'react';
import { Link } from 'react-router';
import { motion } from "framer-motion";

const CourseCard = ({singleData}) => {


    
const {title,image,instructor,description,createdAt,rating,duration,level,_id} =singleData;

    return (
        <div className=' ' >
            
            <motion.div
      className="card bg-[#fefefe] shadow-lg hover:shadow-2xl transition duration-600  rounded-xl overflow-hidden"
      whileHover={{ scale: 1.1 }}
    >
      {/* Course Image */}
      <figure>
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover"
        />
      </figure>

      {/* Card Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-[#11b2a2] mb-2">
          {title}
        </h3>

        <p className="text-gray-500 text-sm mb-1">
          Instructor: <span className="font-medium">{instructor}</span>
        </p>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {description}
        </p>

        <div className="flex justify-between text-sm text-gray-500 mb-3">
          <span>📅 {new Date(createdAt).toLocaleDateString()}</span>
          <span>⭐ {rating}</span>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-700">
            {duration} • {level}
          </p>
          <Link
            to={`/courses/${_id}`}
            className="btn btn-sm bg-[#11b2a2] hover:bg-[#0f9488] text-white border-none"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
            
        </div>
    );
};

export default CourseCard;