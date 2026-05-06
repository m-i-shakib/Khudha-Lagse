import {
  Alert,
  Box,
  Button,
  Modal,
  Snackbar,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import RegistrationForm from "../../components/Register/Register";
import { useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../../components/Login/Login";
import { useSelector } from "react-redux";

import ResetPasswordRequest from "../Account/ResetPasswordRequest";
import ResetPasswordForm from "../Account/ResetPassword";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  outline: "none",
  p: 4,
};

const Auth = ({ open, handleClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { auth } = useSelector((store) => store);
  const [openSnackBar, setOpenSnackBar] = useState(false);

  useEffect(() => {
    // only show snackbar for error
    if (auth.error) {
      setOpenSnackBar(true);
    }

    // register success → verify email page
    if (auth.success && auth.success.includes("Register success")) {
      const email =
        auth.user?.email || localStorage.getItem("pendingVerificationEmail");

      if (email) {
        localStorage.setItem("pendingVerificationEmail", email);
        navigate("/verify-email", {
          state: { email },
        });
      }
    }
  }, [auth.success, auth.error, auth.user, navigate]);

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  return (
    <>
      <Modal
        open={
          location.pathname === "/account/register" ||
          location.pathname === "/account/login" ||
          location.pathname === "/account/reset-password-request" ||
          location.pathname === "/account/reset-password"
        }
        onClose={handleClose}
      >
        <Box sx={style}>
          {location.pathname === "/account/register" ? (
            <RegistrationForm />
          ) : location.pathname === "/account/login" ? (
            <LoginForm />
          ) : location.pathname === "/account/reset-password" ? (
            <ResetPasswordForm />
          ) : (
            <ResetPasswordRequest />
          )}

          <div className="flex justify-center mt-5">
            {location.pathname === "/account/reset-password-request" ||
            location.pathname === "/account/reset-password" ? (
              <Button onClick={() => navigate("/account/login")}>
                Go Back To Login
              </Button>
            ) : (
              <Button onClick={() => navigate("/account/reset-password-request")}>
                Forgot Password
              </Button>
            )}
          </div>

          <Snackbar
            sx={{ zIndex: 50 }}
            open={openSnackBar}
            autoHideDuration={3000}
            onClose={handleCloseSnackBar}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Alert severity="error" sx={{ width: "100%" }}>
              {auth.error}
            </Alert>
          </Snackbar>
        </Box>
      </Modal>
    </>
  );
};

export default Auth;