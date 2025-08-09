import React from 'react'
import { useState } from "react";
import Add from "../img/avatar.png"
import {createUserWithEmailAndPassword,updateProfile } from "firebase/auth";
import {auth,db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [err, seterr] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    const displayName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    const file = e.target[3].files[0];

    try{

      const res =  await createUserWithEmailAndPassword(auth, email, password);

      // Upload image to Cloudinary

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "mychat_avatar");
      formData.append("cloud_name", "dxp4t1qdu"); 

      const uploadRes = await fetch(
        "https://api.cloudinary.com/v1_1/dxp4t1qdu/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadRes.json();
      const photoURL = uploadData.secure_url;

      // Update Firebase user profile
      await updateProfile(res.user, {
        displayName,
        photoURL,
      });

      //Save user info to Firestore
      await setDoc(doc(db, "users", res.user.uid), {
        uid: res.user.uid,
        displayName,
        email,
        photoURL,
      });
      
      await setDoc(doc(db, "userChats", res.user.uid),{});

      navigate("/");

    }catch(err){
      seterr(true);
    }

  };
  return (
    <div className="formContainer">
      <div className="formWrapper">

        <span className='logo'>My Chat</span>
        <span className='title'>Register</span>

        <form onSubmit={handleSubmit}>

          <input type="text" placeholder='Display name' />
          <input type="email" placeholder='Email' />
          <input type="password" placeholder='Password' />
          <input style={{ display: "none" }} type="file" id='file' />

          <label htmlFor="file">
            <img src={Add} alt="" />
            <span>Add an avatar</span>
          </label>
          <button>Sign Up</button>
          {err && <span>Something went wrong</span>}
        </form>
        <p>Do you have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Register
