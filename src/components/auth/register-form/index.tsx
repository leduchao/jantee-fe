// filepath: src/components/auth/register-form/index.tsx
"use client";

import { useState, FormEvent } from "react";

interface RegisterFormProps {
  onSubmit?: (data: { name: string; email: string; password: string }) => void;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (onSubmit) {
      onSubmit({ name, email, password });
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <form
      className="card shadow-sm"
      style={{ maxWidth: "360px", width: "100%" }}
      onSubmit={handleSubmit}
    >
      <div className="card-body p-4">
        <h2 className="card-title text-center mb-4 fw-semibold">
          Create Account
        </h2>

        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-medium">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control"
            placeholder="John Doe"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-control"
            placeholder="••••••••"
            required
            minLength={8}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isLoading}
        >
          {isLoading ? (
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
          ) : null}
          {isLoading ? "Creating account..." : "Sign Up"}
        </button>
      </div>
    </form>
  );
}
