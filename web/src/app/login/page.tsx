"use client";

import { signIn } from "next-auth/react";
import { FormEvent, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { register } from "@/lib/api";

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

    return (
        <main className="min-h-screen bg-surface-container-lowest text-on-surface flex items-center justify-center px-6">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-xl border border-outline-variant/30 bg-surface-container-low p-8 shadow-2xl"
            >
                <div className="mb-8">
                    <p className="mb-2 font-label-sm text-label-sm uppercase tracking-widest text-primary">
                        Grandmaster
                    </p>
                    <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">
                        {isRegistering ? "Create your account" : "Sign in to play"}
                    </h1>
                </div>

                <div className="space-y-5">
                    <label className="block text-sm font-medium text-on-surface-variant">
                        Email
                        <input
                            required
                            type="email"
                            autoComplete="email"
                            maxLength={254}
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            className="mt-2 w-full rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-4 py-3 text-on-surface outline-none transition focus:border-primary"
                        />
                    </label>

                    <label className="block text-sm font-medium text-on-surface-variant">
                        Password
                        <input
                            required
                            type="password"
                            autoComplete={isRegistering ? "new-password" : "current-password"}
                            minLength={isRegistering ? 8 : undefined}
                            maxLength={128}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            className="mt-2 w-full rounded-lg border border-outline-variant/40 bg-surface-container-lowest px-4 py-3 text-on-surface outline-none transition focus:border-primary"
                        />
                    </label>
                </div>

                {isRegistering && <p className="mt-3 text-sm text-on-surface-variant">Use 8–128 characters for your password.</p>}
                {error && <p role="alert" className="mt-4 text-sm text-error">{error}</p>}
                {success && <p role="status" className="mt-4 text-sm text-secondary">{success}</p>}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-7 w-full rounded-lg bg-primary px-4 py-3 font-semibold text-on-primary transition hover:bg-primary-fixed disabled:cursor-not-allowed disabled:opacity-60 shadow-lg shadow-primary/20"
                >
                    {isLoading
                        ? isRegistering
                            ? "Creating account..."
                            : "Signing in..."
                        : isRegistering
                            ? "Create account"
                            : "Sign in"}
                </button>
                <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => {
                        setIsRegistering((current) => !current);
                        setError("");
                        setSuccess("");
                    }}
                    className="mt-4 w-full text-sm text-on-surface-variant transition hover:text-on-surface"
                >
                    {isRegistering
                        ? "Already have an account? Sign in"
                        : "Need an account? Register"}
                </button>
            </form>
        </main>
    );
}
