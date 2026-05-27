"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { authSchema } from "@/features/auth/auth-schema";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthForm({ mode }: { mode: "login" | "signup" | "reset" }) {
  type AuthFields = { email: string; password?: string };
  const schema = mode === "reset" ? authSchema.pick({ email: true }) : authSchema;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<AuthFields>({
    resolver: zodResolver(schema)
  });

  async function onSubmit(values: AuthFields) {
    if (!supabase) return;
    if (mode === "login" && values.password) await supabase.auth.signInWithPassword({ email: values.email, password: values.password });
    if (mode === "signup" && values.password) await supabase.auth.signUp({ email: values.email, password: values.password });
    if (mode === "reset") await supabase.auth.resetPasswordForEmail(values.email);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Reset password"}</CardTitle>
        <p className="text-sm text-muted-foreground">Supabase Auth-ready form with session persistence hooks.</p>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="space-y-2 text-sm">
            Email
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <Input className="pl-9" placeholder="consultant@example.com" {...register("email")} />
            </div>
            {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
          </label>
          {mode !== "reset" && (
            <label className="space-y-2 text-sm">
              Password
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <Input className="pl-9" type="password" placeholder="Minimum 8 characters" {...register("password")} />
              </div>
              {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
            </label>
          )}
          <Button className="w-full" disabled={isSubmitting}>
            {mode === "login" ? "Log in" : mode === "signup" ? "Sign up" : "Send reset link"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
