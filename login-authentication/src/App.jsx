import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";
function App() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState({ email: "", password: "" });
  const [role, setRole] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData, "formdata ===");
    let response = await axios.post("http://localhost:5000/login", formData);
    console.log("response.data.data.token: ", response.data.data.token);
    localStorage.setItem("token", response.data.data.token);
    fetchUserProfile();
  };
  const fetchUserProfile = async () => {
    let response = await axios.get("http://localhost:5000/userProfile", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    console.log("response: ", response.data.data.userinfo.role);
    setRole(response.data.data.userinfo.role);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          onChange={(e) => {
            setFormError((prev) => {
              return {
                ...prev,
                email: !e.target.value.includes("@")
                  ? "Invalid Email Format"
                  : "",
              };
            });
            setFormData((prev) => {
              return { ...prev, email: e.target.value };
            });
          }}
        />
        {formError?.email && <p>{formError.email}</p>}
        <input
          type="password"
          name="password"
          onChange={(e) => {
            setFormError((prev) => {
              return {
                ...prev,
                password:
                  e.target.value.length < 6
                    ? "Password must be 5 character"
                    : "",
              };
            });
            setFormData((prev) => {
              return { ...prev, password: e.target.value };
            });
          }}
        />
        {formError?.password && <p>{formError.password}</p>}
        <button
          type="submit"
          disabled={Object.values(formError).some((e) => e !== "")}
        >
          {" "}
          Submit
        </button>
      </form>
      {role && `Role: ${role}`}
    </>
  );
}

export default App;
