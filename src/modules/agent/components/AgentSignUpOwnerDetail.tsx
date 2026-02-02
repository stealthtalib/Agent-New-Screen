import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { Label } from "@/shared/components/ui/label";

export default function AgentSignUpOwnerDetail() {
  // 🔹 Schema
  const schema = z.object({
    accountType: z.string().min(1),
    beneficiaryName: z.string().min(2),
    bankName: z.string().min(2),
    accountNumber: z.string().min(6),
    swiftCode: z.string().min(4),
    country: z.string().min(1),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { isValid, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      accountType: "",
      beneficiaryName: "",
      bankName: "",
      accountNumber: "",
      swiftCode: "",
      country: "",
    },
  });

  // const emailValue = watch("email");

  const onSubmit = async (data) => {
    console.log("Email:", data.email);
    await new Promise((res) => setTimeout(res, 2000));
    alert("Verification code email pe bhej diya!");
  };

  const isButtonDisabled = !isValid || isSubmitting;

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
              3
            </span>
            Beneficiary Owner Details 75%
          </label>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-2 gap-4"
          >
            <div className="col-span-2">
              <label className="pb-3 block pb-2 text-sm">Account Type</label>
              <Controller
                name="accountType"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    className="flex w-full border rounded-md p-4"
                  >
                    <div className="flex items-center space-x-2 w-1/2">
                      <RadioGroupItem value="company" />
                      <Label>Company Account</Label>
                    </div>
                    <div className="flex items-center space-x-2 w-1/2">
                      <RadioGroupItem value="individual" />
                      <Label>Individual Account</Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>
            <div>
              <label className="pb-3 block pb-2 text-sm">
                Beneficiary Name
              </label>
              <input
                placeholder="ABD Pvt. Ltd."
                {...register("beneficiaryName", { required: true })}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label className="pb-3 block pb-2 text-sm">Bank Name</label>
              <input
                placeholder="ABC Pvt. Ltd."
                {...register("bankName")}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label className="pb-3 block pb-2 text-sm">Account Number</label>
              <input
                placeholder="ABC Pvt. Ltd."
                {...register("accountNumber")}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label className="pb-3 block pb-2 text-sm">Swift Code</label>
              <input
                placeholder="ABC Pvt. Ltd."
                {...register("swiftCode")}
                className="w-full px-4 py-3 mb-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="col-span-2">
              <label className="pb-3 block pb-2 text-sm">Country</label>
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
            <div className="col-span-2">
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
                Send details to Tomatotrails!
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
