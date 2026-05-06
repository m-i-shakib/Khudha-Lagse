import React from "react";
import { Route, Routes } from "react-router-dom";
import SuperAdminSidebar from "./SuperAdminSideBar";
import Customers from "./SuperAdminCustomerTable/Customers";
import SuperAdminRestaurant from "./Restaurants/SuperAdminRestaurant";
import RestaurantRequest from "./RestaurantRequest/RestaurantRequest";
import SuperAdminDashboard from "./Dashboard/SuperAdminDashboard";

const SuperAdmin = () => {
  return (
    <div className="lg:flex justify-between">
      <div>
        <SuperAdminSidebar />
      </div>

      <div className="w-[80vw]">
        <Routes>
          <Route index element={<SuperAdminDashboard />} />
          <Route path="customers" element={<Customers />} />
          <Route path="restaurants" element={<SuperAdminRestaurant />} />
          <Route path="restaurant-request" element={<RestaurantRequest />} />
        </Routes>
      </div>
    </div>
  );
};

export default SuperAdmin;