import Lottie from 'lottie-react';
import React, { use } from 'react';
import lottieicon from '../../../assets/lotti/registerlotti.json'
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import SocialLogin from './socialLogin';
import Swal from 'sweetalert2';

const RegisterPage = () => {

    const navigate = useNavigate()

    const {createUser, updateUser, setUser} = use(AuthContext)

const handleRegister = e => {
    e.preventDefault()
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(name,photo,email,password)

    // create user
    createUser(email,password)
    .then(result =>{
        // console.log(result)

        updateUser({displayName:name, photoURL : photo})
        .then(()=>{
            setUser({displayName:name, photoURL:photo})
        })
        .catch((error)=>{
            // console.log(error)
        })

         Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Your account created successfully",
                    showConfirmButton: false,
                    timer: 1800
                  });

                  navigate(`${location.state ? location.state : '/'}`)

    })
    .catch(error =>{
        // console.log(error)
    })

}

    return (
        <div className="min-h-screen lg:flex  p-7 lg:items-center justify-center gap-20  bg-cover bg-center relative"
            style={{
                backgroundImage:
                    "url('https://i.ibb.co.com/wZwr2R77/lockbg.png')",
            }}>

            <div className='flex items-center justify-center p-6'>
                <Lottie className='w-36 lg:w-96' animationData={lottieicon} loop={true}></Lottie>
            </div>

            <div className="card bg-[#9393937f] w-full max-w-sm shrink-0 shadow-2xl">
            <div className='card-body'>
                <form onSubmit={handleRegister} className="fieldset">
                    <h1 className='text-5xl font-bold text-center mb-8 text-[#11b2a2]'>Register now!</h1>

                    <label className="label text-[#d3cece]">Name</label>
                    <input type="text" name='name' className="input" placeholder="name" required />

                    <label className="label text-[#d3cece]">Photo URl</label>
                    <input type="text" name='photo' className="input" placeholder="PhotoURL" required />

                    <label className="label text-[#d3cece]">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" required />

                    <label className="label text-[#d3cece]">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" required />

                    {/* {
                                    error && <p className='text-red-400'>{error}</p>
                                } */}


                    <button className="btn text-white mt-4 bg-[#11b2a2]">Register</button>

                    <p className="pt-3 text-lg text-[#d3cece]">
                      Already Have An Account?{' '}
                        <Link className="text-red-300 text-xl" to="/auth/login">
                            Login
                        </Link>
                    </p>
                </form>
                        <div className='text-center'>
                            <SocialLogin></SocialLogin>
                        </div>

            </div>
            </div>




        </div>
    );
};

export default RegisterPage;