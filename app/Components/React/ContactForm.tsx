import React from "react";

export default function ContactForm() {
  const [formState, setFormState] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = React.useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  type ErrorType = {
    name: string;
    email: string;
    message: string;
  };

  const validateError = () => {
    const newError: ErrorType = {
      name: "",
      email: "",
      message: "",
    };

    if (!formState.name.trim()) {
      newError.name = "Name is required";
    }
    if (!formState.email.trim()) {
      newError.email = "Email is required";
    }
    if (!formState.message.trim()) {
      newError.message = "Message is required";
    }

    return newError;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // setIsSubmitted(false);
    const validateErrors = validateError();

    if (validateErrors.name || validateErrors.email || validateErrors.message) {
      setErrors(validateErrors);
      return;
    }

    setErrors({
      name: "",
      email: "",
      message: "",
    });
    setIsSubmitted(true);
  };

  return (
    <div>
      {isSubmitted ? (
        <p>Form submitted successfully!</p>
      ) : (
        <div>
          <h1>Contact Form Component</h1>
          <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              required
              value={formState.name}
              onChange={handleChange}
            />
            {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            <br />
            <label>Email:</label>
            <input
              type="email"
              name="email"
              required
              value={formState.email}
              onChange={handleChange}
            />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            <br />
            <label>Message:</label>
            <textarea
              name="message"
              required
              value={formState.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
            <br />
            <button type="submit">Submit</button>
          </form>
        </div>
      )}
    </div>
  );
}
