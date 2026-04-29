"use client";

import { useState } from "react";
import { FloatingLabel, Form } from "react-bootstrap";

interface PasswordInputProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  fieldText?: string;
}

export function PasswordInput({
  id = "password",
  label = "Password",
  value,
  onChange,
  placeholder = "••••••••",
  required = false,
  disabled = false,
  fieldText,
}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="position-relative">
        <FloatingLabel label={label} controlId={id}>
          <Form.Control
            type={show ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            className="pe-5"
          />
        </FloatingLabel>

        <span
          className="position-absolute top-50 end-0 translate-middle-y me-3"
          style={{ cursor: "pointer", zIndex: 5 }}
          onClick={() => setShow((prev) => !prev)}
          onMouseDown={(e) => e.preventDefault()} // prevent input blur
        >
          <i className={`bi ${show ? "bi-eye-slash" : "bi-eye"}`} />
        </span>
      </div>
      
      {fieldText && (
        <Form.Text id={`${id}HelpBlock`} muted>
          {fieldText}
        </Form.Text>
      )}
    </div>
  );
}
