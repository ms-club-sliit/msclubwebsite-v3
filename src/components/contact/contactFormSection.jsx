"use client";
import React, { useState, useRef, useEffect } from "react";
import { submitContactForm } from "@/apis";
import { contactSchema } from "@/types/contactUs/index";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({}); //for feild validation
  const [error, setError] = useState(""); //for API failures
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const successTimeout = useRef(null); //for timeout the sucessmessege

  // handling input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);

      const validatedData = await contactSchema.validate(formData, {
        abortEarly: false,
      });

      const cleanData = {
        name: validatedData.name.trim(),
        email: validatedData.email.trim(),
        message: validatedData.message.trim(),
      };

      await submitContactForm(cleanData);

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setSuccess("Message sent. Thanks for reaching out.");
      setError("");
      setErrors({});

      successTimeout.current = setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      if (err.name === "ValidationError") {
        const formErrors = {};

        err.inner.forEach((e) => {
          formErrors[e.path] = e.message;
        });

        setErrors(formErrors);
        return;
      }

      console.error("Contact form error:", err);
      setError("Failed to send message. Please try again.");
      setSuccess("");
    } finally {
      setIsSubmitting(false);
    }
  };

  // clearing the timeout
  useEffect(() => {
    return () => {
      if (successTimeout.current) {
        clearTimeout(successTimeout.current);
      }
    };
  }, []);

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    className: "field",
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-5">
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="field-label">
            Name
          </label>
          <input
            type="text"
            autoComplete="name"
            placeholder="Your name"
            {...fieldProps("name")}
          />
          {errors.name && (
            <p id="contact-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="field-label">
            Email
          </label>
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...fieldProps("email")}
          />
          {errors.email && (
            <p id="contact-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="field-label">
          Message
        </label>
        <textarea
          rows={7}
          placeholder="Write your message"
          {...fieldProps("message")}
        />
        {errors.message && (
          <p id="contact-message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
        <div aria-live="polite" className="text-sm">
          {success && (
            <p className="text-green-700 dark:text-green-400">{success}</p>
          )}
          {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-md btn-primary sm:w-44"
        >
          {isSubmitting ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                aria-hidden="true"
              ></span>
              Sending
            </>
          ) : (
            "Send message"
          )}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
