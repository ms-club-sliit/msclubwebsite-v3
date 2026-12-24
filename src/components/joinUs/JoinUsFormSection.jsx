"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import { submitJoinForm } from "@/apis";
import ToastUtils from "@/utils/toastUtils";
import { joinUsSchema1, joinUsSchema2 } from "@/types/joinUs";
import { useSearchParams } from "next/navigation";

/* ---------- Reusable Fields ---------- */

const Label = ({ htmlFor, label, required }) => (
  <label htmlFor={htmlFor} className="field-label">
    {label} {required && <span className="text-red-500">*</span>}
  </label>
);

const FieldError = ({ id, error }) =>
  error ? (
    <p id={`${id}-error`} className="field-error">
      {error}
    </p>
  ) : null;

const errorProps = (id, error) => ({
  "aria-invalid": error ? "true" : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

const InputField = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  error = "",
  maxLength,
  pattern,
}) => {
  const getAutoComplete = (inputType) => {
    if (inputType === "email") {
      return "email";
    }
    if (inputType === "tel") {
      return "tel";
    }
    return "off";
  };

  return (
    <div>
      <Label htmlFor={id} label={label} required={required} />
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        pattern={pattern}
        className="field"
        required={required}
        autoComplete={getAutoComplete(type)}
        {...errorProps(id, error)}
      />
      <FieldError id={id} error={error} />
    </div>
  );
};

const TextareaField = ({
  id,
  label,
  rows = 3,
  value,
  onChange,
  placeholder = "",
  required = false,
  error = "",
}) => (
  <div>
    <Label htmlFor={id} label={label} required={required} />
    <textarea
      id={id}
      name={id}
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="field resize-y"
      required={required}
      {...errorProps(id, error)}
    />
    <FieldError id={id} error={error} />
  </div>
);

const SelectField = ({
  id,
  label,
  options,
  value,
  onChange,
  required = false,
  error = "",
}) => (
  <div>
    <Label htmlFor={id} label={label} required={required} />
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className="field"
        required={required}
        {...errorProps(id, error)}
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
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
    <FieldError id={id} error={error} />
  </div>
);

/* ---------- Step Indicator ---------- */

const StepIndicator = ({ currentStep, totalSteps, title, subtitle }) => (
  <div className="mb-8">
    <p className="stamp">
      Step {currentStep} of {totalSteps}
    </p>
    <div className="mt-3 flex gap-1.5" aria-hidden="true">
      {[...Array(totalSteps)].map((_, index) => (
        <span
          key={index}
          className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
            index < currentStep ? "bg-accent" : "bg-raised"
          }`}
        />
      ))}
    </div>
    <h2 className="mt-6 text-2xl font-medium tracking-[-0.01em] text-fg">
      {title}
    </h2>
    <p className="mt-2 text-[15px] text-fg-2">{subtitle}</p>
  </div>
);

/* ---------- Main Form Section ---------- */

const JoinUsFormSection = () => {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 2;

  const academicOptions = [
    "1st Year - Semester 1",
    "1st Year - Semester 2",
    "2nd Year - Semester 1",
    "2nd Year - Semester 2",
    "3rd Year - Semester 1",
    "3rd Year - Semester 2",
    "4th Year - Semester 1",
    "4th Year - Semester 2",
  ];

  const initialFormState = {
    studentId: "",
    fullName: "",
    email: "",
    mobile: "",
    academicYear: "",
    selfIntroduction: "",
    whyJoin: "",
    linkedIn: "",
    github: "",
    blogPage: "",
    volunteeringExperience: "",
    challengeSolved: "",
    futureVision: "",
    skills: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateMobile = (mobile) => {
    if (!mobile) {
      return "Mobile number is required";
    }

    const cleanMobile = mobile.replace(/[\s-]/g, "");
    const mobileRegex = /^0[1-9]\d{8}$/;

    if (!mobileRegex.test(cleanMobile)) {
      return "Invalid format (e.g., 0771234567)";
    }
    return "";
  };

  const handleMobileChange = (e) => {
    let mobile = e.target.value;
    mobile = mobile.replace(/\D/g, "").slice(0, 10);

    setFormData((prev) => ({ ...prev, mobile }));

    if (mobile) {
      const mobileError = validateMobile(mobile);
      setErrors((prev) => ({ ...prev, mobile: mobileError }));
    } else {
      setErrors((prev) => ({ ...prev, mobile: "" }));
    }
  };

  // Auto-fill from URL params
  useEffect(() => {
    const fullName = searchParams.get("fullName");
    const email = searchParams.get("email");
    const yearOfStudy = searchParams.get("yearOfStudy");

    if (fullName || email || yearOfStudy) {
      setFormData((prev) => ({
        ...prev,
        ...(fullName && { fullName }),
        ...(email && { email }),
        ...(yearOfStudy && { academicYear: yearOfStudy }),
      }));
    }
  }, [searchParams]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep1 = async () => {
    try {
      const mobileError = validateMobile(formData.mobile);
      if (mobileError) {
        return { mobile: mobileError };
      }

      await joinUsSchema1.validate(formData, { abortEarly: false });
      return {};
    } catch (err) {
      const validationErrors = {};
      err.inner.forEach((error) => {
        validationErrors[error.path] = error.message;
      });
      return validationErrors;
    }
  };

  const validateStep2 = async () => {
    try {
      await joinUsSchema2.validate(formData, { abortEarly: false });
      return {};
    } catch (err) {
      const validationErrors = {};
      err.inner.forEach((error) => {
        validationErrors[error.path] = error.message;
      });
      return validationErrors;
    }
  };

  const handleNext = async () => {
    const validationErrors = await validateStep1();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCurrentStep(2);
  };

  const handleBack = () => setCurrentStep(1);

  const prepareSubmissionData = () => ({
    studentId: formData.studentId.trim(),
    name: formData.fullName.trim(),
    email: formData.email.trim(),
    contactNumber: formData.mobile.trim(),
    currentAcademicYear: formData.academicYear,
    selfIntroduction: formData.selfIntroduction.trim(),
    reasonForJoin: formData.whyJoin.trim(),
    linkedIn: formData.linkedIn.trim() || "",
    gitHub: formData.github.trim() || "",
    blog: formData.blogPage.trim() || "",
    experiences: formData.volunteeringExperience.trim() || "",
    challenges: formData.challengeSolved.trim() || "",
    goal: formData.futureVision.trim() || "",
    skillsAndTalents: formData.skills.trim()
      ? formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill)
      : [],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = await validateStep2();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionData = prepareSubmissionData();
      await submitJoinForm(submissionData);
      ToastUtils.success(
        "Application submitted. We’ll contact you about a short interview.",
      );
      setFormData(initialFormState);
      setCurrentStep(1);
    } catch (_error) {
      ToastUtils.warn("Couldn’t submit your application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    if (currentStep === 1) {
      return (
        <>
          <StepIndicator
            currentStep={currentStep}
            totalSteps={totalSteps}
            title="Basic information"
            subtitle="Let’s start with your basic details"
          />

          <div className="grid grid-cols-1 gap-5">
            <InputField
              id="studentId"
              label="SLIIT student ID"
              value={formData.studentId}
              onChange={handleInputChange}
              placeholder="IT21012345"
              required
              error={errors.studentId}
            />

            <InputField
              id="fullName"
              label="Full name"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Tharindu Jayasingha"
              required
              error={errors.fullName}
            />

            <InputField
              id="email"
              label="Email address"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="tharindu@example.com"
              required
              error={errors.email}
            />

            <InputField
              id="mobile"
              label="Mobile number"
              maxLength={10}
              pattern="[0-9]{10}"
              type="tel"
              value={formData.mobile}
              onChange={handleMobileChange}
              placeholder="0771234567"
              required
              error={errors.mobile}
            />

            <SelectField
              id="academicYear"
              label="Academic year"
              options={academicOptions}
              value={formData.academicYear}
              onChange={handleInputChange}
              required
              error={errors.academicYear}
            />

            <TextareaField
              id="selfIntroduction"
              label="Self introduction"
              rows={4}
              value={formData.selfIntroduction}
              onChange={handleInputChange}
              placeholder="Your interests and background"
              required
              error={errors.selfIntroduction}
            />
          </div>

          <div className="mt-8 flex justify-end border-t border-line pt-6">
            <button
              type="button"
              onClick={handleNext}
              className="btn btn-md btn-primary"
            >
              Next step
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </>
      );
    }

    return (
      <>
        <StepIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
          title="Tell us more about you"
          subtitle="Share your experiences, interests and goals with us"
        />

        <div className="grid grid-cols-1 gap-5">
          <TextareaField
            id="whyJoin"
            label="Why do you want to join MS Club?"
            rows={3}
            value={formData.whyJoin}
            onChange={handleInputChange}
            placeholder="What motivates you to join our club?"
            required
            error={errors.whyJoin}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputField
              id="linkedIn"
              label="LinkedIn profile"
              type="url"
              value={formData.linkedIn}
              onChange={handleInputChange}
              placeholder="https://linkedin.com/in/yourprofile"
              required
              error={errors.linkedIn}
            />

            <InputField
              id="github"
              label="GitHub profile"
              type="url"
              value={formData.github}
              onChange={handleInputChange}
              placeholder="https://github.com/yourusername"
              required
              error={errors.github}
            />
          </div>

          <InputField
            id="blogPage"
            label="Blog page"
            type="url"
            value={formData.blogPage}
            onChange={handleInputChange}
            placeholder="https://yourblog.com"
            error={errors.blogPage}
          />

          <TextareaField
            id="skills"
            label="Skills and talents"
            value={formData.skills}
            onChange={handleInputChange}
            placeholder="Comma separated, e.g. Web development, UI/UX design, Public speaking"
            required
            error={errors.skills}
          />

          <TextareaField
            id="volunteeringExperience"
            label="Leadership and volunteering experience"
            value={formData.volunteeringExperience}
            onChange={handleInputChange}
            placeholder="Leadership roles or volunteering you’ve done"
            error={errors.volunteeringExperience}
          />

          <TextareaField
            id="challengeSolved"
            label="A challenge you solved"
            value={formData.challengeSolved}
            onChange={handleInputChange}
            placeholder="What the challenge was and how you solved it"
            error={errors.challengeSolved}
          />

          <TextareaField
            id="futureVision"
            label="Future vision"
            value={formData.futureVision}
            onChange={handleInputChange}
            placeholder="Where do you see yourself in 5 years?"
            required
            error={errors.futureVision}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={handleBack}
            className="btn btn-md btn-secondary order-2 sm:order-1"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
            Back
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="btn btn-md btn-primary order-1 min-w-40 sm:order-2"
          >
            {isSubmitting ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                  aria-hidden="true"
                />
                Submitting
              </>
            ) : (
              "Join the Club"
            )}
          </button>
        </div>
      </>
    );
  };

  return (
    <BackgroundContainer>
      <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-card p-6 md:p-10">
        {renderStepContent()}
      </div>
    </BackgroundContainer>
  );
};

export default JoinUsFormSection;
