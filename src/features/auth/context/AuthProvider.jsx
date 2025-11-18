import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../../firebase/firebase.init';
import axios from 'axios';

const googleProvider = new GoogleAuthProvider()

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const createUser = (email,password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const logIn = (email, password) =>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }


    const updateUser = (updateData) =>{
        return updateProfile(auth.currentUser,updateData)
    }


    const logInWithGoogle = () =>{
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    const logOut = () =>{
        setLoading(true)
        return signOut(auth)
    }


    useEffect(()=>{
        const unsubsCribe = onAuthStateChanged(auth , currentUser =>{
            setUser(currentUser)
            setLoading(false)
            if(currentUser?.email){
                const userData = { email: currentUser.email};

                axios.post('https://course-management-server-fawn.vercel.app/jwt', userData,{
                    withCredentials:true
                })
                .then(res =>{
                    // console.log(res.data)
                })
                // .catch(error => console.log(error))

            }



            // console.log('user in the auth state change',currentUser)
        })
        return()=>{
            unsubsCribe()
        }
    },[])




const authInfo = {
    user,
    setUser,
    loading,
    setLoading,
    createUser,
    logIn,
    logOut,
    logInWithGoogle,
    updateUser

}

    return (
       <AuthContext value={authInfo}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;