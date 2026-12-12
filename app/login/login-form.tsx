"use client";
import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { signIn } from "../actions";
import { Button } from "../ui/button";
export default function LoginForm() {
  const [error, action, pending] = useActionState(signIn, "");
  const [visible, show] = useState(false);
  return (
    <form action={action} className="stack mt-7">
      <label>
        Username
        <input
          autoComplete="username"
          name="username"
          required
          maxLength={64}
          defaultValue="scout"
        />
      </label>
      <div>
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            maxLength={128}
          />
          <button
            className="absolute right-0 top-0 h-full px-3"
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => show(!visible)}
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>
      {error && (
        <div role="alert" className="alert">
          {error}
        </div>
      )}
      <Button disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
        <ArrowRight />
      </Button>
    </form>
  );
}
