"use client";

import { PasswordInput } from "@/components/common/password-input";
import { useState, SubmitEvent } from "react";
import { Button, FloatingLabel, Form, Stack } from "react-bootstrap";

interface SignUpFormProps {
  onSubmit?: (data: { name: string; email: string; password: string }) => void;
}

export function SignUpForm({ onSubmit }: SignUpFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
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
    <Form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <FloatingLabel label="Full Name">
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
        </FloatingLabel>

        <FloatingLabel label="Email">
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

        <PasswordInput
          id="confirmPassword"
          label="Confirm Password"
          value={confirmPassword}
          onChange={setConfirmPassword}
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
          {isLoading ? "Creating account..." : "Sign Up"}
        </Button>
      </Stack>
    </Form>
  );
}
