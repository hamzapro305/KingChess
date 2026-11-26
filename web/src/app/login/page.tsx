"use client";

import { signIn } from "next-auth/react";
import { FormEvent, useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { register } from "@/lib/api";
import Shell from "@/components/design/Shell";
import SymbolIcon from "@/components/design/SymbolIcon";
import { PreviewBoard } from "@/components/design/Replay";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    if (isRegistering) {
      try {
        await register({ email, password });
        setIsRegistering(false);
        setSuccess("Account created. Sign in to continue.");
      } catch (registrationError) {
        setError(
          registrationError instanceof Error
            ? registrationError.message
            : "Registration failed",
        );
      } finally {
        setIsLoading(false);
      }
      return;
    }

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!result?.ok) {
        setError("Invalid email or password");
        setIsLoading(false);
        return;
      }

      window.location.assign(result.url ?? "/");
    } catch {
      setError("Unable to sign in. Please try again shortly.");
    } finally {
      setIsLoading(false);
    }
  }

  const [ply, setPly] = useState(0);
  const [showInfo, setShowInfo] = useState("");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPly(25);
      return;
    }
    const timer = window.setInterval(
      () => setPly((value) => (value + 1) % 34),
      1400,
    );
    return () => window.clearInterval(timer);
  }, []);

  function changeMode(register: boolean) {
    setIsRegistering(register);
    setError("");
    setSuccess("");
    setShowInfo("");
  }

  return (
    <Shell screen="landing" onAuthMode={changeMode}>
      <section className="screen on" id="s-landing">
        <div className="land">
          <div className="board-wrap">
            <div className="glow" />
            <div id="landBoard">
              <PreviewBoard ply={ply} />
            </div>
          </div>
          <form className="panel auth" onSubmit={handleSubmit}>
            <h2>{isRegistering ? "Create your account" : "Enter the arena"}</h2>
            <input
              className="field"
              aria-label="Email address"
              placeholder="Email address"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              className="field"
              aria-label="Password"
              placeholder="Password"
              type="password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              minLength={isRegistering ? 8 : undefined}
              maxLength={128}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {!isRegistering && (
              <div className="rowline">
                <label>
                  <input type="checkbox" className="remember-check" /> Remember
                  me
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setShowInfo("Password recovery is unavailable.")
                  }
                >
                  Forgot?
                </button>
              </div>
            )}
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            {(success || showInfo) && (
              <p role="status">{success || showInfo}</p>
            )}
            <button
              className="btn red wide lg"
              disabled={isLoading}
              type="submit"
            >
              {isLoading
                ? "Please wait…"
                : isRegistering
                  ? "Create account"
                  : "Sign in & play"}
            </button>
            <div className="sep">or continue with</div>
            <div className="oauth">
              {["Google", "Apple"].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  className="btn"
                  onClick={() =>
                    setShowInfo(provider + " sign-in is unavailable.")
                  }
                >
                  <SymbolIcon name={"i-" + provider.toLowerCase()} />
                  {provider}
                </button>
              ))}
            </div>
            <div className="newhere">
              {isRegistering ? "Already registered? " : "New here? "}
              <button type="button" onClick={() => changeMode(!isRegistering)}>
                {isRegistering ? "Sign in" : "Create free account"}
              </button>
            </div>
            <div className="livetag">
              <span>
                <span className="dot" />
                Live board
              </span>
              <span>
                Match <b>{Math.ceil(ply / 2) || 1}</b>
              </span>
            </div>
          </form>
        </div>
        <div className="social">
          {["ig", "fb", "yt"].map((name) => (
            <span key={name}>
              <SymbolIcon name={"i-" + name} />
            </span>
          ))}
        </div>
      </section>
    </Shell>
  );
}
