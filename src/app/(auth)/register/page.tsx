"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  User,
  ArrowRight,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";


import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useSignUp } from "@/src/hooks/useSignUp";
import { useRouter } from "next/navigation";
import { signupSchema, SignupSchema } from "@/src/schemas/signup.schema";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);

  const { mutate, isPending, error, isError } = useSignUp();

  const router = useRouter();

  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const {
    handleSubmit,
    control,
  } = form;

  const onSubmit = (values: SignupSchema) => {
    mutate(values, {
      onSuccess: () => {
        router.push("/login");
      },
    });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/30 blur-[150px]" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/30 blur-[150px]" />

      <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <Card className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white/95 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-xl">

        <CardHeader className="space-y-6 pb-2 text-center">

          <div className="space-y-2">

            <CardTitle className="my-4 text-4xl font-extrabold tracking-tight text-slate-900">
              Create Account
            </CardTitle>

            <p className="text-base text-slate-500">
              Create your account to get started
            </p>

          </div>

        </CardHeader>

        <CardContent>

          <Form {...form}>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >

              {/* Name */}

              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">

                    <FormLabel className="text-sm font-semibold text-slate-700">
                      Full Name
                    </FormLabel>

                    <FormControl>

                      <div className="relative">

                        <User
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <Input
                          placeholder="John Doe"
                          className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 shadow-sm transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                          {...field}
                        />

                      </div>

                    </FormControl>

                    <FormMessage className="text-red-500" />

                  </FormItem>
                )}
              />
              {/* Email */}

              <FormField
                control={control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-semibold text-slate-700">
                      Email Address
                    </FormLabel>

                    <FormControl>
                      <div className="relative">
                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <Input
                          type="email"
                          placeholder="john@example.com"
                          autoComplete="email"
                          className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 pr-4 text-[15px] shadow-sm transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                          {...field}
                        />
                      </div>
                    </FormControl>

                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              {/* Password */}

              <FormField
                control={control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-semibold text-slate-700">
                      Password
                    </FormLabel>

                    <FormControl>
                      <div className="relative">
                        <Lock
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          autoComplete="new-password"
                          className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 pr-12 text-[15px] shadow-sm transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                          {...field}
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </FormControl>

                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />

              {/* Sign Up Button */}

              <Button
                type="submit"
                disabled={isPending}
                className="group h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.98]"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              {/* API Error */}

              {isError && error && (
                <p className="text-center text-sm font-medium text-red-500">
                  {error.message}
                </p>
              )}

              {/* Footer */}

              <p className="pt-2 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
                >
                  Login
                </Link>
              </p>

            </form>

          </Form>

        </CardContent>

      </Card>

    </main>
  );
}