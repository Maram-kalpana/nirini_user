import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Lock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { setPasswordViaInvite } from "@/services/customerAuthService";

/*
 * NOTE: I don't have your customerAuthService.js file, so add this export there
 * (it should just POST to /storefront/auth/set-password):
 *
 *   export const setPasswordViaInvite = ({ token, password }) =>
 *     axiosClient.post("/storefront/auth/set-password", { token, password })
 *       .then((res) => res.data);
 */

const SetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    if (!token) {
      setErrorMsg("This invite link is missing its token. Please use the link from your email.");
      return false;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return false;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!validate()) return;

    setIsLoading(true);
    try {
      const response = await setPasswordViaInvite({ token, password });

      setSuccessMsg(
        response.message || "Password set successfully. You can now log in."
      );

      setTimeout(() => {
        navigate("/account");
      }, 1500);
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
        "This invite link is invalid or has expired. Please contact support."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-bl from-stone-50 via-white to-stone-100 px-5 py-12">
      <div className="max-w-md w-full mx-auto">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="font-heading text-2xl sm:text-3xl font-bold text-stone-800 tracking-widest"
          >
            Nirini
          </Link>
        </div>

        <div className="mb-5">
          <h1 className="font-heading text-3xl sm:text-4xl text-stone-800 mb-1.5 sm:mb-2">
            Set Your Password
          </h1>
          <p className="font-body text-stone-500 text-xs sm:text-sm">
            Choose a password to activate your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          <div className="space-y-1 sm:space-y-1.5">
            <label className="font-body text-xs sm:text-sm font-medium text-stone-700 flex items-center gap-1.5 sm:gap-2">
              <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-400" />
              New Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 font-body text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="At least 6 characters"
              required
            />
          </div>

          <div className="space-y-1 sm:space-y-1.5">
            <label className="font-body text-xs sm:text-sm font-medium text-stone-700 flex items-center gap-1.5 sm:gap-2">
              <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-400" />
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 font-body text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Re-enter your password"
              required
            />
          </div>

          {errorMsg && (
            <div className="flex items-center gap-1.5 sm:gap-2 bg-red-50 border border-red-200 rounded-xl p-2.5 sm:p-3">
              <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 flex-shrink-0" />
              <p className="text-red-600 font-body text-[10px] sm:text-xs">{errorMsg}</p>
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-1.5 sm:gap-2 bg-green-50 border border-green-200 rounded-xl p-2.5 sm:p-3">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
              <p className="text-green-600 font-body text-[10px] sm:text-xs">{successMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-body font-medium text-sm transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Setting Password...
              </>
            ) : (
              <>
                Set Password <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 sm:mt-8 text-center">
          <p className="font-body text-xs sm:text-sm text-stone-500">
            Already have a password?
            <Link
              to="/account"
              className="text-primary font-medium hover:text-primary/80 transition-colors ml-1.5 sm:ml-2 border-b-2 border-primary/30 hover:border-primary pb-0.5"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SetPassword;