import Link from "next/link";
import { Container } from "react-bootstrap";
import { SignUpForm } from "@/components/auth/sign-up-form";

export default function RegisterPage() {
  return (
    <Container fluid="sm" className={`h-100`}>
      <div className="d-flex align-items-center justify-content-center h-100">
        <div className="p-5" style={{ minWidth: "400px", width: "600px" }}>
          <div className="mb-5">
            <h1 className="mb-2 fw-bold">Create account</h1>
            <p className={`mb-0 text-muted`}>
              Fill in your details below to get started with Jantee.
            </p>
          </div>
          <SignUpForm />
          <p className="text-center mt-5 mb-0">
            Already have an account? <Link href="/sign-in">Sign in</Link>.
          </p>
        </div>
      </div>
    </Container>
  );
}
