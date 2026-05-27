import Link from "next/link";
import { AuthForm } from "@/features/auth/auth-form";

export default function ResetPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="reset" />
        <p className="text-center text-sm text-muted-foreground">
          Remembered it? <Link className="text-primary" href="/login">Back to login</Link>
        </p>
      </div>
    </main>
  );
}
