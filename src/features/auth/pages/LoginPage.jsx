import Lottie from 'lottie-react';
import React, { use } from 'react';
import loginlottie from '../../../assets/lotti/loginlottie.json'
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import SocialLogin from './socialLogin';
import Swal from 'sweetalert2';


const LoginPage = () => {

    

    const navigate = useNavigate()

    const{logIn} = use(AuthContext)
    const location = useLocation()
    const from = location.state || '/';

const handleLogin = e =>{
    e.preventDefault()
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(email,password)
    // create login
    logIn(email,password)
    .then(result =>{
        // console.log(result)

        Swal.fire({
            position: "center",
            icon: "success",
            title: "Successfully Logged in",
            showConfirmButton: false,
            timer: 1800
          });

          navigate(from)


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
                <Lottie className='w-48 lg:w-[550px]' animationData={loginlottie} loop={true}></Lottie>
            </div>

            <div className="card bg-[#9393937f] w-full max-w-sm shrink-0 shadow-2xl">
            <div className='card-body'>
                <form onSubmit={handleLogin} className="fieldset">
                    <h1 className='text-5xl font-bold text-center mb-8 text-[#11b2a2]'>Login now!</h1>

                    

                    <label className="label text-[#d3cece]">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" required />

                    <label className="label text-[#d3cece]">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" required />

                    {/* {
                                    error && <p className='text-red-400'>{error}</p>
                                } */}


                    <button className="btn text-white mt-4 bg-[#11b2a2]">Login</button>

                    <p className="pt-3 text-lg text-[#d3cece]">
                      Don't Have An Account?{' '}
                        <Link className="text-red-300 text-xl" to="/auth/register">
                            Register
                        </Link>
                    </p>
                </form>
                <div className='text-center'>
                <SocialLogin from={from}></SocialLogin>
                </div>
            </div>
            </div>




        </div>
    );
};

export default LoginPage;