import React, { useState } from 'react'
import addAvatar from '../assets/AddAvatar.png'
import '../styles/SignUp.css'
import {createUserWithEmailAndPassword, updateProfile  } from "firebase/auth";
import { auth, db } from '../FirebaseConfig';
import { doc, setDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { ClipLoader } from 'react-spinners';

const SignUp : React.FC = () => {
  const [error,setError] = useState<string>("")
  const navigate = useNavigate()
  const [isLoading,setIsLoading] = useState<boolean>(false)


  const uploadImageToCloudinary = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'chatapp');
    formData.append('cloud_name', 'dceyw053f');

    try {
      const response = await fetch(
        'https://api.cloudinary.com/v1_1/dceyw053f/image/upload',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Cloudinary Upload Error:', errorData);
        throw new Error('Failed to upload image to Cloudinary');
      }

      const data = await response.json();
      return data.secure_url;
    } catch (error: any) {
      setError(error.message);
      return null;
    }
  };

  const handleSubmit = async(e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true)

    const form = e.currentTarget;
    const displayName = (form[0] as HTMLInputElement).value;
    const email = (form[1] as HTMLInputElement).value;
    const password = (form[2] as HTMLInputElement).value;
    const fileInput = form[3] as HTMLInputElement;
    const file = fileInput.files?.[0];
    try{
      const res = await createUserWithEmailAndPassword(auth,email,password);

      if(file){
       const photoURL = await uploadImageToCloudinary(file);

       if (photoURL) {
         await updateProfile(res.user, {
           displayName,
           photoURL,
         });
 
         await setDoc(doc(db, "users", res.user.uid), {
           uid: res.user.uid,
           displayName,
           email,
           photoURL,
           
         });
         console.log(res)
         await setDoc(doc(db, "userChats", res.user.uid), {});
       }
      }
       setTimeout(() => {
        setIsLoading(false)
        navigate("/login")
       }, 2000);
    }catch(err : any){
      setIsLoading(false)
      setError(err.message)
    }
  }

  return (
    <div className='signup'>
      <div className="container">
        <div className="heading">
      <span className='logo'>Kazy Chat</span>
      <span className='register'>Register</span>


      </div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Name'/>
        <input type="email" placeholder='Email'/>
        <input type="password" placeholder='Password' />
        <input style={{display : "none"}} type="file" id='file'/>
        <label htmlFor="file">
            <img src={addAvatar} alt="" />
            <p>Add an avatar</p>
        </label>
        <button type='submit'>Sign Up</button>
        {error && <p style={{color : "red"}}>{error}</p>}
      </form>
      <p>You do have an account? <Link to="/login">Login</Link></p>
      </div>
      {isLoading && (
        <div className="clip-overlay" >
          <div className="clip-content">
            <ClipLoader color="#fff" size={50} />
          </div>
        </div>
      )}
    </div>
  )
}

export default SignUp;
