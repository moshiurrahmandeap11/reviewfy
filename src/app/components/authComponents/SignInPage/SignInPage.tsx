"use client";

import { signIn } from "@/lib/auth-client";
import {
  Button,
  Checkbox,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { useState } from "react";

const SignInPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn.email({
        email,
        password,
        rememberMe,
      });

      if (result?.error) {
        setError(result.error.message || "Failed to sign in");
      } else {
        window.location.href = "/dashboard";
      }
    } catch (err) {
      setError("An unexpected error occurred");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const validateEmail = (value: string): string | null => {
    if (!value) return "Email is required";
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
      return "Please enter a valid email address";
    }
    return null;
  };

  const validatePassword = (value: string): string | null => {
    if (!value) return "Password is required";
    if (value.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (!/[A-Z]/.test(value)) {
      return "Password must contain at least one uppercase letter";
    }
    if (!/[0-9]/.test(value)) {
      return "Password must contain at least one number";
    }
    return null;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-md mx-auto relative">
        {/* Liquid Glass Card */}
        <div className="relative backdrop-blur-xl bg-white/30 dark:bg-gray-900/30 rounded-3xl shadow-2xl border border-white/50 dark:border-white/10 transition-all duration-300 overflow-hidden">
          {/* Inner Glow Effect */}
          <div className="absolute inset-0 bg-linear-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent opacity-50"></div>

          {/* Content */}
          <div className="relative p-6 sm:p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                Sign in to continue your journey
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-3 rounded-xl bg-red-500/10 dark:bg-red-500/20 border border-red-500/20 backdrop-blur-sm animate-shake">
                <p className="text-red-600 dark:text-red-400 text-sm text-center">
                  {error}
                </p>
              </div>
            )}

            <Form className="flex flex-col gap-5 w-full" onSubmit={onSubmit}>
              {/* Email Field */}
              <TextField
                isRequired
                name="email"
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                isDisabled={isLoading}
                validate={validateEmail}
                className="w-full"
              >
                <Label className="text-gray-700 dark:text-gray-200 font-medium">
                  Email
                </Label>
                <Input
                  placeholder="john@example.com"
                  className="w-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 focus:border-blue-500 transition-all duration-300"
                  type="email"
                  startContent={
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  }
                />
                <FieldError />
              </TextField>

              {/* Password Field */}
              <TextField
                isRequired
                name="password"
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPassword(e.target.value)
                }
                isDisabled={isLoading}
                validate={validatePassword}
                className="w-full"
              >
                <Label className="text-gray-700 dark:text-gray-200 font-medium">
                  Password
                </Label>
                <Input
                  placeholder="Enter your password"
                  className="w-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 focus:border-blue-500 transition-all duration-300"
                  type="password"
                  startContent={
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  }
                />
                <Description className="text-xs text-gray-500 dark:text-gray-400">
                  Must be at least 8 characters with 1 uppercase and 1 number
                </Description>
                <FieldError />
              </TextField>

              {/* Remember Me & Forgot Password */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-center gap-2">
                  <Checkbox
                    isSelected={rememberMe}
                    onValueChange={(selected: boolean) =>
                      setRememberMe(selected)
                    }
                    isDisabled={isLoading}
                    size="sm"
                    className="text-gray-700 dark:text-gray-300"
                  >
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Remember me
                    </span>
                  </Checkbox>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    /* Handle forgot password */
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-all duration-300 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <Button
                  type="submit"
                  color="primary"
                  isLoading={isLoading}
                  isDisabled={isLoading}
                  className="flex-1 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
                <Button
                  type="reset"
                  variant="bordered"
                  onPress={() => {
                    setEmail("");
                    setPassword("");
                    setError(null);
                    setRememberMe(false);
                  }}
                  isDisabled={isLoading}
                  className="flex-1 font-semibold py-3 px-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 backdrop-blur-sm transition-all duration-300"
                >
                  Reset
                </Button>
              </div>
            </Form>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don&apos;t have an account?{" "}
                <Link
                  href={"/auth/signup"}
                  className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-all duration-300 hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
