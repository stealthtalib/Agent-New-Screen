import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

export default function AgentSignupDetail() {
  // 🔹 Schema
  const emailSchema = z.object({
    companyName: z
      .string()
      .regex(/^[A-Za-z0-9 ]{2,50}$/, "Company name must be 2–50 characters"),
    email: z
      .string()
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"),
    address1: z
      .string()
      .regex(/^.{5,100}$/, "Address Line 1 must be 5–100 characters"),
    address2: z
      .string()
      .regex(/^.{0,100}$/, "Address Line 2 must be max 100 characters")
      .optional(),
    city: z.string().regex(/^[A-Za-z ]{2,30}$/, "Invalid city name"),
    country: z.string().regex(/^[A-Za-z ]{2,30}$/, "Invalid country name"),
    pincode: z.string().regex(/^[0-9]{5,6}$/, "Pincode must be 5 or 6 digits"),
    countryCode: z.string().regex(/^\+[0-9]{1,4}$/, "Invalid country code"),
    phone: z
      .string()
      .regex(/^[0-9]{7,12}$/, "Phone number must be 7–12 digits"),
  });

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(emailSchema),
    mode: "onChange",
  });

  const emailValue = watch("email");

  const onSubmit = async (data) => {
    console.log("Email:", data.email);
    await new Promise((res) => setTimeout(res, 2000));
    alert("Verification code email pe bhej diya!");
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
          Sign In
        </Link>
      </div>
      <div className="flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-[0px_60px_147px_0px_#f1340b1f] px-40 py-30 max-w-5xl w-full">
          <div className="text-left">
            <h1 className="text-3xl font-medium pb-10">Agent Sign Up</h1>
          </div>
          <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 mb-4 pb-4">
            <span className="bg-[#F2F4F7] w-5 h-5 rounded-full gap-2 text-dark flex items-center justify-center text-xs">
              2
            </span>
            Company Details
          </label>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-2 gap-4"
          >
            <div>
              <input
                placeholder="ABC Company"
                {...register("companyName", {
                  required: "Company name is required",
                })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
              {errors.companyName && (
                <p className="error">{errors.companyName.message}</p>
              )}
            </div>
            <div>
              <input
                placeholder="Email"
                {...register("email", { required: "Email is required" })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
              {errors.email && <p className="error">{errors.email.message}</p>}
            </div>
            <div>
              <input
                placeholder="Address Line 1"
                {...register("address1", { required: true })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <input
                placeholder="Address Line 2"
                {...register("address2")}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full px-4 py-6 mb-3 border">
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Delhi">Delhi</SelectItem>
                      <SelectItem value="Mumbai">Mumbai</SelectItem>
                      <SelectItem value="Bangalore">Bangalore</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.city && <p className="error">{errors.city.message}</p>}

              {/* <Select>
                <SelectTrigger className="w-full px-4 py-6 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500">
                  <SelectValue placeholder="City" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>City</SelectLabel>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select> */}
            </div>
            <div>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full px-4 py-6 mb-3 border">
                      <SelectValue placeholder="Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="India">India</SelectItem>
                      <SelectItem value="USA">USA</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />

              {/* <Select>
                <SelectTrigger className="w-full px-4 py-6 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500">
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Country</SelectLabel>
                    <SelectItem value="India">India</SelectItem>
                    <SelectItem value="USA">USA</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select> */}
            </div>
            <div>
              <input
                placeholder="Pincode"
                {...register("pincode", { required: true })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="flex gap-2">
              <Controller
                name="countryCode"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-24 px-4 py-6 mb-3 border">
                      <SelectValue placeholder="+91" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+91">+91</SelectItem>
                      <SelectItem value="+87">+87</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />

              {/* <Select>
                <SelectTrigger className="w-full px-4 py-6 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-24">
                  <SelectValue placeholder="+91" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>+91</SelectLabel>
                    <SelectItem value="+91">+91</SelectItem>
                    <SelectItem value="+87">+87</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select> */}
              <input
                placeholder="Contact Number"
                {...register("phone", { required: true })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 flex-1"
              />
            </div>
            <div className="col-span-2">
              <Link to="/agentsignowner">
                <button
                  disabled={isButtonDisabled}
                  type="submit"
                  style={{
                    marginTop: 20,
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "10px",
                    color: "#fff",
                    cursor: isButtonDisabled ? "not-allowed" : "pointer",
                    background: isButtonDisabled
                      ? "#ccc"
                      : "linear-gradient(to right, #F1340B, #F1340B)",
                    transition: "0.3s",
                  }}
                >
                  Next Step
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
