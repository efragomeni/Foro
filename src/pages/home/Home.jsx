import React from "react";
import { Tema } from "../../components/Tema/Tema";
import "./home.css";

export const Home = () => {
  return (
    <div className="contenedor-principal">
      <div className="contenedor-principal-general">
        <h2>GENERAL</h2>
        <div className="contenedor-general">
          <Tema></Tema>
          <Tema></Tema>
          <Tema></Tema>
        </div>
      </div>
      <div className="contenedor-principal-trending">
        <div className="contenedor-trending-titulo">
          <h2>TRENDING</h2>
          <h3>Los temas del momento</h3>
        </div>
        <Tema></Tema>
        <Tema></Tema>
        <Tema></Tema>
      </div>
    </div>
  );
};
