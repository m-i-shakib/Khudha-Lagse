import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");

  const sendCode = async () => {
    try {
      await axios.post(
        `http://localhost:5454/auth/reset-password-request?email=${email}`
      );

      alert("Verification code sent to your email");
    } catch (error) {
      console.log(error);
      alert("Error sending email");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">

      <div className="bg-white p-6 rounded-lg shadow-md w-80">

        <h2 className="text-xl font-bold mb-4">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 w-full mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={sendCode}
          className="bg-blue-500 text-white p-2 w-full rounded"
        >
          Send Code
        </button>

      </div>

    </div>
  );
};

export default ForgotPassword;