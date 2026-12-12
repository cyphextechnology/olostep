import { Radar as Scope } from "lucide-react";
import { Radar } from "../radar";
import LoginForm from "./login-form";
import "./login.css";
export const metadata = { title: "Sign in · Cyphex Scout" };
export default function Login() {
  return (
    <div className="shell loginShell">
      <section className="loginCard">
        <div className="loginArt">
          <div className="flex items-center gap-2 text-xl font-semibold">
            <Scope size={27} />
            Cyphex Scout
          </div>
          <Radar />
          <div className="relative">
            <h2>Business research</h2>
            <p>
              Discover leads, review evidence and draft proposals in one
              workspace.
            </p>
          </div>
        </div>
        <div className="loginFields">
          <h1>Welcome back</h1>
          <p>Sign in to your Scout workspace.</p>
          <LoginForm />
        </div>
      </section>
    </div>
  );
}
