import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { toast } from "sonner";

export default function EmailVerificationForm() {
  // 🔹 Schema
  const emailSchema = z.object({
    email: z.string().min(1, "Email required").email("Enter your valid email"),
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(emailSchema),
    mode: "onChange",
  });

  const emailValue = watch("email");

  const onSubmit = async (data) => {
    console.log("Email:", data.email);
    await new Promise((res) => setTimeout(res, 2000));
  };

  const isButtonDisabled = !emailValue || !isValid || isSubmitting;

  return (
    <div
      className="sign-up relative min-h-screen  flex flex-col"
      style={{ backgroundImage: "url('/Illustrations.png')" }}
    >
      <div className="flex justify-between items-center p-5">
        <a href="#">
          <img src="/tmt-logo.svg" alt="Logo" />
        </a>
        <Link
          to="/login"
          className="font-medium text-white text-sm py-2 px-5 rounded-sm bg-[#F1340B]"
        >
          Log In
        </Link>
      </div>
      <div className="flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-[0px_60px_147px_0px_#f1340b1f] px-40 py-30 max-w-5xl w-full">
          <div className="text-left">
            <h1 className="text-3xl font-medium pb-10">Agent Sign Up</h1>
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 mb-4 pb-4">
              <span className="bg-[#F2F4F7] w-5 h-5 rounded-full gap-2 text-dark flex items-center justify-center text-xs">
                1
              </span>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email..."
              {...register("email")}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                border: errors.email ? "1px solid red" : "1px solid #ccc",
                borderRadius: "5px",
              }}
            />

            {errors.email && (
              <p style={{ color: "red", marginTop: 4 }}>
                {errors.email.message}
              </p>
            )}
            <Link to="/verify">
              <button
                type="submit"
                disabled={isButtonDisabled}
                onClick={() =>
                  toast.success("Verification code sent successfully!")
                }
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
                {isSubmitting ? "Sending..." : "Send Verification Code"}
              </button>
            </Link>

            {/* Login link */}
            <p style={{ marginTop: 20, textAlign: "center" }}>
              Already have an account?{" "}
              <Link style={{ color: "red" }} to="/login">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
