"use client";

import { PasswordInput } from "@/components/common/password-input";
import Link from "next/link";
import { useState, SubmitEvent } from "react";
import { Button, FloatingLabel, Form, Stack } from "react-bootstrap";

interface SignInFormProps {
  onSubmit?: (data: { email: string; password: string }) => void;
}

export function SignInForm({ onSubmit }: SignInFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    if (onSubmit) {
      onSubmit({ email, password });
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <FloatingLabel label="Email" controlId="email">
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </FloatingLabel>

        <PasswordInput
          id="password"
          value={password}
          onChange={setPassword}
          fieldText="Your password must be 8-20 characters long, contain letters and
            numbers, and must not contain spaces, special characters, or emoji."
          required
        />

        <Button
          variant="primary"
          type="submit"
          className="w-100 fw-bold"
          disabled={isLoading}
        >
          {isLoading ? (
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
          ) : null}
          {isLoading ? "Signing in..." : "Sign In"}
        </Button>

        <div className="text-end">
          <Link href="/forgot-password">Forgot password?</Link>
        </div>

        <div className="text-center">
          <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
            <hr className="flex-grow-1 my-0" />
            <span className="text-muted small">or sign in with</span>
            <hr className="flex-grow-1 my-0" />
          </div>

          <Stack
            direction="horizontal"
            gap={2}
            className="mx-auto justify-content-center"
          >
            <Button variant="link" size="lg">
              <i className="bi bi-google"></i>
            </Button>
            <Button variant="link" size="lg">
              <i className="bi bi-facebook"></i>
            </Button>
            <Button variant="link" size="lg">
              <i className="bi bi-microsoft"></i>
            </Button>
            <Button variant="link" size="lg">
              <i className="bi bi-github"></i>
            </Button>
          </Stack>
        </div>
      </Stack>
    </Form>
  );
}
