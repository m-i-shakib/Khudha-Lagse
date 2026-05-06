import React, { useState } from "react";
import { Button, TextField, Typography, Alert } from "@mui/material";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { API_URL } from "../../../config/api";

const VerifyEmail = () => {
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const email =
    location.state?.email || localStorage.getItem("pendingVerificationEmail");

  const handleVerify = async () => {
    if (!email) {
      setErrorMessage("Email not found. Please register again.");
      return;
    }

    if (!code.trim()) {
      setErrorMessage("Please enter verification code");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const res = await axios.post(
        `${API_URL}/auth/verify-email?email=${email}&code=${code}`
      );

      localStorage.removeItem("pendingVerificationEmail");

      navigate("/account/login", {
        state: {
          successMessage: res.data?.message || "Email verified successfully",
        },
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-[400px] p-6 bg-black text-white rounded-lg">
        <Typography variant="h5" className="text-center mb-4">
          Email Verification
        </Typography>

        <Typography className="text-center mb-4">
          Enter the code sent to {email || "your email"}
        </Typography>

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Verification Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          margin="normal"
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
          onClick={handleVerify}
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify Email"}
        </Button>
      </div>
    </div>
  );
};

export default VerifyEmail;