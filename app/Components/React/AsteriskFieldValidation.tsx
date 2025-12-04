import React, { useState } from 'react';
import "./styles.css";

function AsteriskFieldValidation() {
  const [formData, setFormData] = useState({
    name: "",
    location: ""
  })

  const [error, setError] = useState<{name: string, location: string}>({
    name: "",
    location: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value
    }))

    setError((prev) => ({
      ...prev,
      [id]: ""
    }))
  }

  const validate = () => {
    const newError: {name: string, location: string} = {
      name: "",
      location: ""
    };

    if (!formData.name.trim()) {
      newError.name = "Name is required"
    }
    if (!formData.location.trim()) {
      newError.location = "location is required"
    }

    return newError;
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(false);

    const validateError = validate();

    if (Object.keys(validateError).length > 0) {
      setError(validateError);
      return;
    }

    setError({
      name: "",
      location: ""
    });
    setIsSubmitted(true);
  }

  return (
    <div className="container">
      <h1 className="title">Asterisk Field Validation</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="name" className="label">
            Name <span className="asterisk">*</span>
          </label>
          <input
            id="name"
            className="input"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {error.name && <p className="error-text">{error.name}</p>}
        </div>

        <div className="input-group">
          <label htmlFor="location" className="label">
            Location <span className="asterisk">*</span>
          </label>
          <input
            id="location"
            className="input"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter your location"
          />
          {error.location && <p className="error-text">{error.location}</p>}
        </div>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
      {
        isSubmitted &&
        <div>
            <p>Submitted Successfully</p>
            <p> Name : {formData.name}</p>
            <p> Location : {formData.location}</p>
        </div>
      }
    </div>
  );
}

export default AsteriskFieldValidation;
