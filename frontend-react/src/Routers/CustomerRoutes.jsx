import React from "react";
import { Route, Routes } from "react-router-dom";

import HomePage from "../customers/pages/Home/HomePage";
import Navbar from "../customers/components/Navbar/Navbar";
import Cart from "../customers/pages/Cart/Cart";
import Profile from "../customers/pages/Profile/Profile";
import PaymentSuccess from "../customers/pages/PaymentSuccess/PaymentSuccess";
import Search from "../customers/components/Search/Search";
import CreateRestaurantForm from "../Admin/AddRestaurants/CreateRestaurantForm";
import Restaurant from "../customers/pages/Restaurant/Restaurant";
import PasswordChangeSuccess from "../customers/pages/Auth/PasswordChangeSuccess";
import NotFound from "../customers/pages/NotFound/NotFound";
import VerifyEmail from "../customers/pages/Auth/VerifyEmail";
import ResetPassword from "../customers/pages/Account/ResetPassword";
import ResetPasswordRequest from "../customers/pages/Account/ResetPasswordRequest";

const CustomerRoutes = () => {
  return (
    <div className="relative">
      <nav className="sticky top-0 z-50">
        <Navbar />
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/account/:register" element={<HomePage />} />

        <Route
          path="/account/reset-password-request"
          element={<ResetPasswordRequest />}
        />

        <Route
          path="/account/reset-password"
          element={<ResetPassword />}
        />

        <Route path="/restaurant/:city/:title/:id" element={<Restaurant />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/payment/success/:id" element={<PaymentSuccess />} />

        <Route path="/my-profile/*" element={<Profile />} />

        <Route path="/search" element={<Search />} />

        <Route path="/admin/add-restaurant" element={<CreateRestaurantForm />} />

        <Route path="/password_change_success" element={<PasswordChangeSuccess />} />

        <Route path="/verify-email" element={<VerifyEmail />} />

        <Route path="/*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default CustomerRoutes;