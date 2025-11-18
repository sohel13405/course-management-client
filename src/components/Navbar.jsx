import React, { use } from 'react';
import logo from '../assets/logo.png'
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { UserIcon } from 'lucide-react';
import { AuthContext } from '../features/auth/context/AuthContext';
// import { motion } from "motion/react"
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const Navbar = () => {

  const navigate = useNavigate()

 

  const handleLogOut = () => {
    logOut()
      .then(result => {
        // console.log(result)

        Swal.fire({
          position: "center",
          icon: "success",
          title: "Successfully Logged Out",
          showConfirmButton: false,
          timer: 1900
        });
        navigate('/')

      })
      .catch(error => {
        // console.log(error)


      })
  }

  const { user, logOut } = use(AuthContext)


 const link = <>
  <motion.li initial={{ color: "#4b5563" }}  whileHover={{ scale: 1.2,color: "#e0b336" }} transition={{ type: "motion", stiffness: 300 }}>
    <NavLink to='/' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>HOME</NavLink>
  </motion.li>

  {user && (
    <>
      <motion.li initial={{ color: "#4b5563" }}  whileHover={{ scale: 1.2,color: "#e0b336" }} transition={{ type: "motion", stiffness: 300 }}>
        <NavLink to='/myEnrolledCourses' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>MY ENROLLED COURSES</NavLink>
      </motion.li>
      <motion.li initial={{ color: "#4b5563" }}  whileHover={{ scale: 1.2,color: "#e0b336" }} transition={{ type: "motion", stiffness: 300 }}>
        <NavLink to='/myCreatedCourse' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>MY CREATED COURSES</NavLink>
      </motion.li>
    </>
  )}

  <motion.li initial={{ color: "#4b5563" }}  whileHover={{ scale: 1.2,color: "#e0b336" }}  transition={{ type: "motion", stiffness: 300 }}>
    <NavLink to='/addCourses' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>ADD COURSES</NavLink>
  </motion.li>

  <motion.li initial={{ color: "#4b5563" }}  whileHover={{ scale: 1.2,color: "#e0b336" }} transition={{ type: "motion", stiffness: 300 }}>
    <NavLink to='/about' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>ABOUT</NavLink>
  </motion.li>

  <motion.li initial={{ color: "#4b5563" }} whileHover={{ scale: 1.2,color: "#e0b336" }} transition={{ type: "motion", stiffness: 300 }}>
    <NavLink to='/contact' className={({ isActive }) => isActive ? " text-[#11b2a2] font-bold" : ""}>CONTACTS</NavLink>
  </motion.li>
</>

  return (
    <div className='sticky top-0 z-50 shadow-md '>
      <div className="navbar bg-[#f7f7f7dc] shadow-sm px-12">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">


              {link}


            </ul>
          </div>

          <motion.div
            animate={{ x: [0, 40, 0] }}
            transition={{ duration: 6, repeat: Infinity }}

          >
            <img className='w-56' src={logo} alt="" />
          </motion.div>

        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className=" text-sm   gap-5 menu-horizontal px-1">

            {link}

          </ul>
        </div>


        <div
          className="navbar-end">

          
            
            <p className='hidden lg:block  p-2 rounded-2xl mr-2.5 text-xs px-4'>{user && user.email}</p>
          
          
         
          <img
                    className=' hidden lg:block w-8 border rounded-full mr-5'
                    data-tooltip-id="user-tooltip"
                    data-tooltip-content={user?.displayName}
                    src={user?.photoURL || UserIcon}
                    alt=" "/>
          <Tooltip id="user-tooltip" place="top" effect="solid" />

          {
            user ? <NavLink to='/auth/login'><motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => console.log('hover started!')}


              onClick={handleLogOut} className="btn  btn-outline btn-accent">LogOut</motion.button></NavLink> : <NavLink to='/auth/login'><motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => console.log('hover started!')}


                className="btn  btn-outline btn-accent">LOGIN</motion.button></NavLink>
          }

          {/* <img src="" alt="" /> */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;