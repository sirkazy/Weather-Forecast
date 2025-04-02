import React, { useState, useEffect, useContext } from "react";
import "./App.css";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import {BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { ClipLoader } from "react-spinners";
import Call from "./components/Call";

const App = () => {
  const {currentUser} = useContext(AuthContext) ?? {};
  const [isLoading,setIsLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 3000);
  },[])

  return (
      <div className="App">
        {isLoading ? <div 
        style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh"}}>
          <ClipLoader color="#3498db" size={50} />
          </div> :
        <BrowserRouter>
        <Routes>
          <Route path="/">
          <Route index element={ currentUser ?
            <Home/> : <Navigate to="/login"/>}
            />
          <Route path="login" element={<Login/>}/>
          <Route path="signup" element={<SignUp/>}/>
          <Route path="call" element={<Call/>}/>
          </Route>
          </Routes>
          </BrowserRouter>
}
      </div>
  );
};

export default App; 