import React from "react";
import { Route, Routes } from "react-router-dom";
import Signup from "../Page/Signup";
import Signin from "../Page/Signin";
import Home from "../Page/Home";
import AppLayout from "../Page/AppLayout";
import Description from "../Page/description";
import Verify from "../Page/Verify";
import Profile from "../Page/Profile";
import AddCourse from "../Page/AddCourse";
import CoursePlay from "../Page/CoursePlay";

function Allroutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="/description/:id" element={<Description />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/Signin" element={<Signin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/addcourse" element={<AddCourse />} />
          <Route path="/play/:id" element={<CoursePlay />} />
        </Route>
      </Routes>
    </div>
  );
}

export default Allroutes;
