// AgentVerification.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AgentVerification = () => {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code || code.length < 6) {
      setError("6 digit verification code daalo");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Code verified:", code);

      navigate("/agent-signup-complete");
    } catch (err) {
      setError("Invalid code, phir try karo");
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || code.length < 6;

  return (
    <div
      className="sign-up relative min-h-screen flex flex-col"
      style={{ backgroundImage: "url('/Illustrations.png')" }}
    >
      <div className="flex justify-between items-center p-5">
        <Link to="/">
          <img src="/tmt-logo.svg" alt="Logo" className="h-10" />
        </Link>
        <Link
          to="/agent-signup"
          className="font-medium text-white text-sm py-2 px-5 rounded-sm bg-[#f1340b] hover:bg-[#d82c09]"
        >
          Log in
        </Link>
      </div>
      <div className="flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-[0px_60px_147px_0px_#f1340b1f] px-40 py-30 max-w-5xl w-full">
          <div className="text-left">
            <h1 className="text-3xl font-medium pb-10">Agent Sign Up</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 mb-4 pb-4">
              <span className="bg-[#F2F4F7] w-5 h-5 rounded-full gap-2 text-dark flex items-center justify-center text-xs">
                1
              </span>
              Verification Code
            </label>
            <div>
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} // sirf digits
                placeholder="Enter verification code"
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 shadow-sm"
                disabled={isLoading}
              />
              {error && (
                <p className="mt-3 text-sm text-red-600 font-medium text-center">
                  {error}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-3 text-center">
                Didn't receive code?{" "}
                <button
                  type="button"
                  onClick={() => toast.success("Code resend failed")}
                  className="text-red-500 font-semibold hover:text-red-600 underline cursor-pointer"
                  disabled={isLoading}
                >
                  Resend Code
                </button>
              </p>
            </div>
            <Link to="/agentsign">
              <button
                type="submit"
                onClick={() =>
                  toast.success("verification code successfully sent")
                }
                disabled={isButtonDisabled}
                style={{
                  marginTop: 20,
                  width: "100%",
                  padding: "12px",
                  border: "none",
                  borderRadius: "5px",
                  color: "#fff",
                  cursor: isButtonDisabled ? "not-allowed" : "pointer",
                  background: isButtonDisabled
                    ? "#ccc"
                    : "linear-gradient(to right, #F1340B, #F1340B)",
                  transition: "0.3s",
                }}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-6 w-6 mx-auto mb-2"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Verifying...
                  </>
                ) : (
                  "Next Step"
                )}
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AgentVerification;
