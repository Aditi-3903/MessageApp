import React from "react";
import { Route, Routes } from "react-router-dom";
import FrontPage from "./Pages/FrontPage";
import Signup from "./Pages/SignUp";
import HomePage from "./Pages/HomePage";
import UserProfilePage from "./Pages/UserProfilePage";
import ProfilePage from "./Pages/ProfilePage";


const App = () => {
 
  return (
  <>
  <Routes>
    <Route path="/" element={<FrontPage/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/homepage" element={<HomePage/>}/>
    <Route path="/userprofile" element={<UserProfilePage/>}/>
    <Route path="/profilepage" element={<ProfilePage/>}/>
  </Routes>
  </>
  );
};

export default App;
