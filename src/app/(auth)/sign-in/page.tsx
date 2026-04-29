import Link from "next/link";
import { Container, Stack } from "react-bootstrap";
import { SignInForm } from "@/components/auth/sign-in-form";

export default function LoginPage() {
  return (
    <Container fluid="sm" className={`h-100`}>
      <div className="d-flex align-items-center justify-content-center h-100">
        <div className="p-5" style={{ minWidth: "400px", width: "600px" }}>
          <div className="mb-5">
            <h1 className="mb-2 fw-bold">Sign in</h1>
            <p className={`mb-0 text-muted`}>
              Enter your email and password to continue.
            </p>
          </div>
          <SignInForm />
          <p className="text-center mt-5 mb-0">
            Don&apos;t have an account? <Link href="/sign-up">Sign up</Link>.
          </p>
        </div>
      </div>
    </Container>
  );
}
