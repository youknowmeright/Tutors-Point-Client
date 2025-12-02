import React, { useContext } from 'react';
import { NavLink } from 'react-router';


import { ToastContainer, toast } from 'react-toastify';
import Lottie from 'lottie-react';
import { AuthContext } from '../../Context/AuthContext/AuthContext.jsx';

import groovyWalkAnimation from '../../assets/lottties/Web Development.json';

const Register = () => {
  const { createUser, setLoading } = useContext(AuthContext);

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    setLoading(true);
    createUser(email, password)
      .then((userCredential) => {
        console.log('User created:', userCredential.user);
         toast.success("Registration  Successful!",);
        form.reset();
      })
      .catch((error) => {
        console.error('Error:', error.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="hero min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="flex flex-col lg:flex-row items-center bg-base-100 shadow-2xl rounded-xl w-full max-w-5xl overflow-hidden">
        {/* Left: Form */}
        <div className="card-body w-full lg:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-center lg:text-left mb-6">Register Now</h1>
          <form onSubmit={handleRegister}>
            <fieldset className="space-y-4">
              <div>
                <label className="label block mb-1">Name</label>
                <input type="text" name="name" className="input input-bordered w-full" placeholder="Name" />
              </div>
              <div>
                <label className="label block mb-1">Email</label>
                <input type="email" name="email" className="input input-bordered w-full" placeholder="Email" />
              </div>
              <div>
                <label className="label block mb-1">Photo-url</label>
                <input type="email" name="photo" defaultValue={'http://imbb.com'} className="input input-bordered w-full" placeholder="Url" />
              </div>
              <div>
                <label className="label block mb-1">Password</label>
                <input type="password" name="password" className="input input-bordered w-full" placeholder="Password" />
              </div>

              <div className="flex justify-between items-center mt-2">
                <div className="text-sm">
                  <p>Already Registered?</p>
                  <NavLink
                    to="/login"
                    className="text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors duration-200"
                  >
                    Login
                  </NavLink>
                </div>
              </div>

              <button className="btn btn-neutral w-full mt-4">Register</button>
               <ToastContainer />
            </fieldset>
          </form>
        </div>

        {/* Right: Animation */}
        <div className="hidden lg:flex w-1/2 bg-base-200 items-center justify-center p-8">
          <Lottie animationData={groovyWalkAnimation} loop={true} className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default Register;
