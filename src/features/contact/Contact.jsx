import { Mail, MapPin, Phone, Send } from 'lucide-react';
import React from 'react';
import Swal from 'sweetalert2';


const Contact = () => {

    

const handleClick = e =>{
    e.preventDefault()
    const form = e.target;
    const text = form.text.value;
    const email = form.email.value;
    // console.log(text,email)


    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your message has been send",
        showConfirmButton: false,
        timer: 1500
      });
      
      form.reset()
}


    return (
        <div>
            <div className="min-h-screen bg-gradient-to-br from-[#0a0a0ae4] to-[#458283] py-20 px-5 flex justify-center">
                <div className="max-w-6xl w-full ">

                    {/* Title */}
                    <div className="text-center mb-16 ">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                            Contact <span className="text-[#11b2a2]">Us</span>
                        </h1>
                        <p className="mt-4 text-[#d2d0d0] max-w-2xl mx-auto font-medium">
                            Have questions about courses or need support? We’re here to help.
                        </p>
                    </div>

                    {/* Main Layout */}
                    <div className="grid md:grid-cols-2 gap-12">

                        {/* Contact Info Card */}
                        <div className="bg-[#c1bfbf31] border border-[#cbc8c83d] backdrop-blur-xl  shadow-2xl rounded-3xl p-10 ">
                            <h2 className="text-2xl font-semibold text-white mb-6">
                                Get in Touch
                            </h2>

                            <div className="flex items-start gap-4 mb-8">
                                <Mail className="text-[#11b2a2] w-7 h-7" />
                                <div>
                                    <h3 className="font-semibold text-white">Email</h3>
                                    <p className="text-[#cbc7c7]">mdsh13405@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 mb-8">
                                <Phone className="text-[#11b2a2] w-7 h-7" />
                                <div>
                                    <h3 className="font-semibold text-white">Phone</h3>
                                    <p className="text-[#cbc7c7]">+880 017 99 87 28 39</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <MapPin className="text-[#11b2a2] w-7 h-7" />
                                <div>
                                    <h3 className="font-semibold text-white">Address</h3>
                                    <p className="text-[#cbc7c7]">Mohammadpur Dhaka</p>
                                </div>
                            </div>

                            <div className="mt-12 border-t border-[#cbc7c7] pt-6">
                                <p className="text-[#cbc7c7] text-sm">
                                    Our support team typically replies within 24 hours.
                                </p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-[#c1bfbf31] border border-[#cbc8c83d] backdrop-blur-xl shadow-xl rounded-3xl p-10 ">
                            <h2 className="text-2xl font-semibold text-white mb-6">
                                Send a Message
                            </h2>

                            <form onSubmit={handleClick} className="space-y-6">
                                <div>
                                    <label className="text-white font-medium">Your Name</label>
                                    <input
                                        type="text"
                                        name='text'
                                        required
                                        className="w-full mt-2 px-4 py-3 border border-[#cbc7c7] rounded-xl 
                 bg-transparent text-white placeholder:text-gray-300
                 focus:outline-none focus:ring-2 focus:ring-[#11b2a2]/50"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="text-white font-medium">Email Address</label>
                                    <input
                                        type="email"
                                        name='email'
                                        required
                                        className="w-full mt-2 px-4 py-3 border border-[#cbc7c7] rounded-xl 
                 bg-transparent text-white placeholder:text-gray-300
                 focus:outline-none focus:ring-2 focus:ring-[#11b2a2]/50"
                                        placeholder="you@example.com"
                                    />
                                </div>

                                <div>
                                    <label className="text-white font-medium">Message</label>
                                    <textarea
                                        rows="4"
                                        required
                                        className="w-full mt-2 px-4 py-3 border border-[#cbc7c7] rounded-xl 
                 bg-transparent text-white placeholder:text-gray-300
                 focus:outline-none focus:ring-2 focus:ring-[#11b2a2]/50"
                                        placeholder="Write your message..."
                                    />
                                </div>

                                <button
                                
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-[#11b2a2] text-white py-3 rounded-xl hover:bg-[#0f766e] transition shadow-md font-medium"
                                >
                                    <Send size={18} />
                                    Send Message
                                </button>
                            </form>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;