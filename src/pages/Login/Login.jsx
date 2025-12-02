import React, { useContext } from 'react';
import { NavLink } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthContext } from '../../Context/AuthContext/AuthContext.jsx';

const Login = () => {
  const { signIn, googleSignIn } = useContext(AuthContext);

  const handleLogin = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((userCredential) => {
        toast.success("Login Successful!");
        form.reset();
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => {
        toast.success("Google Login Successful!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="hero min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
        <div className="card-body">

          <h1 className="text-3xl font-bold text-center mb-4">Login Now</h1>

          <form onSubmit={handleLogin}>
            <fieldset className="space-y-4">

              <div>
                <label className="label block mb-1">Email</label>
                <input type="email" name="email" className="input input-bordered w-full" />
              </div>

              <div>
                <label className="label block mb-1">Password</label>
                <input type="password" name="password" className="input input-bordered w-full" />
              </div>

              <button className="btn btn-neutral w-full mt-4">Login</button>
              <button type="button" onClick={handleGoogleLogin} className="btn btn-outline w-full mt-2">
                Login with Google
              </button>

              <ToastContainer />
            </fieldset>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;
