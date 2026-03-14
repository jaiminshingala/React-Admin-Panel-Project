import React from "react";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../pages/dashboard/Dashboard";
import Login from "../pages/auth/Login";
import ProductList from "../pages/products/ProductList";

function AppRoutes(){

 return(
  <Routes>

   <Route path="/login" element={<Login/>}/>

   <Route
    path="/"
    element={
      <PrivateRoute>
        <Dashboard/>
      </PrivateRoute>
    }
   />

   <Route
    path="/products"
    element={
      <PrivateRoute>
        <ProductList/>
      </PrivateRoute>
    }
   />

  </Routes>
 )
}

export default AppRoutes;