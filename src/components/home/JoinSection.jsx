"use client";

import React, { useState } from "react";
import { CheckIcon, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { JOIN_FORM_URL } from "@/constants/generalConstants";

const YEAR_OPTIONS = [
  "1st Year - Semester 1",
  "1st Year - Semester 2",
  "2nd Year - Semester 1",
  "2nd Year - Semester 2",
  "3rd Year - Semester 1",
  "3rd Year - Semester 2",
  "4th Year - Semester 1",
  "4th Year - Semester 2",
];

const JoinSection = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    yearOfStudy: "",
  });
  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    yearOfStudy: "",
  });

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email) {
      return "Email is required";
    }
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setFormData((prev) => ({ ...prev, email }));
    setErrors((prev) => ({ ...prev, email: "" }));
  };

  const handleFullNameChange = (e) => {
    const fullName = e.target.value;
    setFormData((prev) => ({ ...prev, fullName }));
    setErrors((prev) => ({ ...prev, fullName: "" }));
  };

  const handleYearChange = (e) => {
    const yearOfStudy = e.target.value;
    setFormData((prev) => ({ ...prev, yearOfStudy }));
    setErrors((prev) => ({ ...prev, yearOfStudy: "" }));
  };

  const validateForm = () => {
    const newErrors = {
      fullName: "",
      email: "",
      yearOfStudy: "",
    };

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    const emailError = validateEmail(formData.email);
    if (emailError) {
      newErrors.email = emailError;
    }

    if (!formData.yearOfStudy) {
      newErrors.yearOfStudy = "Please select your year of study";
    }

    setErrors(newErrors);
    return !newErrors.fullName && !newErrors.email && !newErrors.yearOfStudy;
  };

  const benefits = [
    "Hands-on workshops and training",
    "Networking with industry professionals",
    "Exclusive access to resources and opportunities",
  ];

  const fieldProps = (name) => ({
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section
      id="join"
      className="border-t border-line bg-card px-6 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-site items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Pitch */}
        <div>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
            Ready to join our tech community?
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-fg-2">
            Membership is free and gives you access to workshops, networking and
            resources to grow your tech career.
          </p>
          <ul className="mt-8 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <CheckIcon
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-accent-ink"
                  aria-hidden="true"
                />
                <span className="text-[15px] text-fg-2">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="w-full rounded-2xl border border-line bg-page p-6 md:p-8 lg:ml-auto lg:max-w-md">
          <h3 className="text-xl font-medium text-fg">Apply to join</h3>
          <form
            className="mt-6 space-y-5"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();

              if (!validateForm()) {
                return;
              }

              const params = new URLSearchParams();
              if (formData.fullName) {
                params.set("fullName", formData.fullName);
              }
              if (formData.email) {
                params.set("email", formData.email);
              }
              if (formData.yearOfStudy) {
                params.set("yearOfStudy", formData.yearOfStudy);
              }
              router.push(`/join-us?${params.toString()}`);
            }}
          >
            <div>
              <label htmlFor="join-fullName" className="field-label">
                Full name <span className="text-red-500">*</span>
              </label>
              <input
                id="join-fullName"
                type="text"
                autoComplete="name"
                placeholder="Tharindu Jayasingha"
                value={formData.fullName}
                onChange={handleFullNameChange}
                className="field"
                {...fieldProps("fullName")}
              />
              {errors.fullName && (
                <p id="fullName-error" className="field-error">
                  {errors.fullName}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="join-email" className="field-label">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                id="join-email"
                type="email"
                autoComplete="email"
                placeholder="tharindu@example.com"
                value={formData.email}
                onChange={handleEmailChange}
                className="field"
                {...fieldProps("email")}
              />
              {errors.email && (
                <p id="email-error" className="field-error">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="join-year" className="field-label">
                Year of study <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="join-year"
                  value={formData.yearOfStudy}
                  onChange={handleYearChange}
                  className="field"
                  {...fieldProps("yearOfStudy")}
                >
                  <option value="">Select year</option>
                  {YEAR_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-fg-3"
                  aria-hidden="true"
                />
              </div>
              {errors.yearOfStudy && (
                <p id="yearOfStudy-error" className="field-error">
                  {errors.yearOfStudy}
                </p>
              )}
            </div>
            {/* <button type="submit" className="btn btn-md btn-primary w-full">
              Join the Club
            </button> */}

            {/* Remove the below Link when join-us page is fixed */}
            <Link
              href={JOIN_FORM_URL}
              target="_blank"
              className="btn btn-md btn-primary w-full"
            >
              Join the Club
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
};

export default JoinSection;
