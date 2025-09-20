import { Routes, Route } from "react-router-dom";

import { NavBar } from "../components/NavBar/NavBar";

import { Home } from "../pages/home/Home";
import { Login } from "../pages/login/Login";

export const Navigation = () => {
  return (
    <>
      <NavBar></NavBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

      </Routes>
    </>
  );
};
