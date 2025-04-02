import React, { useContext, useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../FirebaseConfig';
import '../styles/Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
// import Apple from "../assets/Apple.png"
// import Gmail from "../assets/Gmail.png"

const Login : React.FC = () => {
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleLogin = async (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);

    const form = e.currentTarget;
    const email = (form[0] as HTMLInputElement).value;
    const password = (form[1] as HTMLInputElement).value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setTimeout(() => {
        setIsLoading(false);
        navigate("/");
      }, 2000);
    } catch (error) {
      setIsLoading(false);
      setError("Invalid email or password");
    }
  };

  return (
    <div className='login'>
      <div className="container">
        <div className="heading">
          <span>Welcome Back</span>
          <p>Don't have an account? <Link to="/signup" className='sign'>Sign Up</Link></p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="label-input">
          <label htmlFor="email">Enter email</label>
          <input type="email" required />
          </div>
          <div className="label-input">
          <label htmlFor="email">Enter password</label>
          <input type="password" required />
          </div>
          <button type="submit">Sign in</button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
        <div className='hrtags'>
          <hr />
          <p>Sign in with </p>
          <hr />
          </div>
        <div className='gmail-apple'>
        <div className="gmail">
          <img src={require("../assets/Gmail.png")} alt="" />
        </div>
        <div className="apple">
          <img src={require("../assets/Apple.png")} alt="" />
        </div>
        </div>
      </div>

      {isLoading && (
        <div className="clip-overlay" >
          <div className="clip-content">
            <ClipLoader color="#fff" size={50} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
