import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";

import { Eye, EyeOff } from "lucide-react";
import { Form } from "@/shared/components/ui/form";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { adminService } from "../services";
import { CardTitle } from "@/shared/components/ui/card";
import { CardDescription } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";

//schema
const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(14, "Password must be not exceed 14 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character",
    ),
});

export type LoginFormType = z.infer<typeof formSchema>;

const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const form = useForm<LoginFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values: LoginFormType) => {
    const result = await adminService.login(values);
    if (result.isLeft()) {
      toast.error(result.value);
    } else {
      navigate("/");
    }
  };

  const isButtonDisabled =
    !form.formState.isValid || form.formState.isSubmitting;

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
          <Card className="shadow-none border-none">
            <CardHeader className="text-left">
              <CardTitle className="text-3xl font-medium pb-5">
                Log in
              </CardTitle>
              <CardDescription className="text-gray-400">
                Welcome back! Please enter your details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your email"
                            {...field}
                            className="w-full px-4 py-6 mb-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                          />
                        </FormControl>
                        <FormMessage className="text-red-500" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400">
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="••••••••"
                              {...field}
                              className="w-full px-4 py-6 mb-0 border border-gray-300 rounded-sm focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5 " />
                              ) : (
                                <Eye className="h-5 w-5 relative" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-500" />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    style={{
                      marginTop: 20,
                      width: "100%",
                      padding: "12px",
                      height: "48px",
                      border: "none",
                      borderRadius: "5px",
                      color: "#fff",
                      cursor: isButtonDisabled ? "not-allowed" : "pointer",
                      background: isButtonDisabled
                        ? "#ccc"
                        : "linear-gradient(to right, #F1340B, #F1340B)",
                      transition: "0.3s",
                    }}
                    disabled={
                      !form.formState.isValid || form.formState.isSubmitting
                    }
                  >
                    {form.formState.isSubmitting ? "Logging in..." : "Log In"}
                  </Button>
                </form>{" "}
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
