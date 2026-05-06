import React from "react";
import { Route, Routes } from "react-router-dom";
import CustomerRoutes from "./CustomerRoutes";
import AdminRouters from "./AdminRouters";
import SuperAdmin from "../SuperAdmin/SuperAdmin";
import { useSelector } from "react-redux";
import NotFound from "../customers/pages/NotFound/NotFound";

const Routers = () => {

  const { auth } = useSelector((store) => store);

  return (
    <Routes>

      {/* SUPER ADMIN */}
      <Route
        path="/super-admin/*"
        element={auth?.user?.role === "ROLE_SUPER_ADMIN" ? <SuperAdmin /> : <NotFound />}
      />

      {/* RESTAURANT ADMIN */}
      <Route
        path="/admin/restaurant/*"
        element={<AdminRouters />}
      />

      {/* CUSTOMER */}
      <Route
        path="/*"
        element={<CustomerRoutes />}
      />

    </Routes>
  );
};

export default Routers;