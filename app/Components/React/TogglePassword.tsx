import React, { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";
import "../../CSS/TogglePassword.css"; // Assuming you have a CSS file for styling

function TogglePassword() {
  const [isToggle, setIsToggle] = useState(false);
  const [password, setPassword] = useState("");
  const [hashPass, setIsHashPass] = useState("");

  function returnAsterick(length: number) {
    let asterik = "";
    for (let i = 0; i < length; i++) {
      asterik += "*";
    }
    setIsHashPass(asterik);
  }

  const handleClick = () => {
    setIsToggle((prev) => !prev);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (e.target.value.length > 0) {
      returnAsterick(e.target.value.length);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Toggle Password</h1>
      <div className="password-wrapper">
        <input
          type="text"
          id="password"
          placeholder="Enter password"
          className="password-input"
          data-testid="password-input"
          value={isToggle ? hashPass : password}
          onChange={handleChange}
        />
        <span className="icon" data-testid="toggle-icon" onClick={handleClick}>
          {isToggle ? <p>😑</p> : <p>😶</p>}
        </span>
      </div>
      <span className="visibility-label" data-testid="visibility-label">
        {isToggle ? "Password Hidden" : "Password Visible"}
      </span>
    </div>
  );
}

export default TogglePassword;
