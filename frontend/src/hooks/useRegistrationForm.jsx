import { useState } from "react";
import { useFetch } from "./useFetch";

const API_URL = "http://localhost:8000/API/register/";

export const useRegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    gender: "",
    dob: "",
    address: "",
  });

  const [success, setSuccess] = useState("");

  const { loading, error, fetchData } = useFetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const reset = () => {
    setFormData({
      name: "",
      mobile: "",
      gender: "",
      dob: "",
      address: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetchData(formData);
    if (res) {
      setSuccess("Saved successfully!");
      reset();
    }
  };

  return { formData, handleChange, handleSubmit, loading, error, success };
};
