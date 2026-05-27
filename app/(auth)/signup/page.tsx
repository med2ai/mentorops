import Link from "next/link";
import { AuthForm } from "@/features/auth/auth-form";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="signup" />
        <p className="text-center text-sm text-muted-foreground">
          Already have access? <Link className="text-primary" href="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}
