import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext'; 
import { 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { auth } from '../../Firebase/Firebase.init.js';
import axios from 'axios';

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [bookedTutors, setBookedTutors] = useState([]);

  const googleProvider = new GoogleAuthProvider();

  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const SignOutUser = () => signOut(auth);

  // Add tutor to booked list
  const bookTutor = (tutor) => {
    setBookedTutors((prev) => {
      if (!prev.find((t) => t._id === tutor._id)) {
        return [...prev, tutor];
      }
      return prev;
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser?.email) {
        axios.post('https://server-pi-tan.vercel.app/jwt', { email: currentUser.email }, { withCredentials: true })
          .then(res => console.log('JWT response:', res.data))
          .catch(err => console.error('Error fetching JWT:', err));
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const AuthInfo = {
    createUser,
    signIn,
    googleSignIn,
    SignOutUser,
    user,
    loading,
    setUser,
    setLoading,
    bookedTutors,
    bookTutor
  };

  return (
    <AuthContext.Provider value={AuthInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
