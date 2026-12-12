"use client";
import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff, Radar } from "lucide-react";
import { demoUsername, demoPassword } from "../../lib/demo";
import { signIn, signUp } from "../actions";
import { Button } from "../ui/button";
export default function LoginForm({
  signup,
  allowDemo,
}: {
  signup: boolean;
  allowDemo: boolean;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, action, pending] = useActionState(signup ? signUp : signIn, "");
  const [visible, show] = useState(false);
  return (
    <form action={action} className="stack mt-7">
      <label>
        Username
        <input
          autoComplete="username"
          name="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
          maxLength={64}
          placeholder={signup ? "Choose a username" : "Username"}
        />
      </label>
      <div>
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input
            id="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type={visible ? "text" : "password"}
            minLength={signup ? 12 : 1}
            autoComplete={signup ? "new-password" : "current-password"}
            placeholder={
              signup ? "At least 12 characters" : "Enter your password"
            }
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
      {signup && (
        <label>
          Confirm password
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            required
            maxLength={128}
          />
        </label>
      )}
      {error && (
        <div role="alert" className="alert">
          {error}
        </div>
      )}
      <Button disabled={pending}>
        {signup
          ? pending
            ? "Creating account..."
            : "Create account"
          : pending
            ? "Signing in..."
            : "Sign in"}
        <ArrowRight />
      </Button>
      {allowDemo && (
        <div className="grid gap-2 text-center">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => {
              show(false);
              setUsername(demoUsername);
              setPassword(demoPassword);
            }}
          >
            <Radar /> Use demo account
          </Button>
          <small>
            View and download leads, contacts and proposals from all accounts.
            Each sign-in starts a new research session. Available through
            December 31, 2026 (Pakistan time).
          </small>
        </div>
      )}
    </form>
  );
}
