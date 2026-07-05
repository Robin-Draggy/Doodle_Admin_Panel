import { useState, type FC, type JSX } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { PrimaryButton } from "src/components/ui/button/primary.button";
import { HookFormTextInput } from "src/components/ui/input/text.input";

interface SignInFormData {
  email: string;
  password: string;
}

export const SignIn: FC = (): JSX.Element => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: SignInFormData) => {
    console.log("Sign in with:", data);
    // Handle sign-in logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12 transition-colors duration-300">
      <div className="w-full max-w-md">
        <div className="bg-surface rounded-2xl shadow-xl p-8 md:p-10 border border-border transition-colors duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-black dark:text-white">Welcome Back</h1>
            <p className="text-secondary mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <HookFormTextInput
              name="email"
              control={control}
              label="Email Address"
              placeholder="you@example.com"
              type="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              }}
              error={errors.email}
            />

            {/* Password */}
            <div className="relative">
              <HookFormTextInput
                name="password"
                control={control}
                label="Password"
                placeholder="••••••••"
                type={showPassword ? "text" : "password"}
                rules={{
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                }}
                error={errors.password}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-secondary hover:text-text transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>


            {/* Submit Button */}
            <PrimaryButton type="submit" className="w-full justify-center">
              Sign In
            </PrimaryButton>
          </form>
        </div>
      </div>
    </div>
  );
};