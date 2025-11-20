import { useState } from "react";

const API_RESET = "http://localhost:8000/API/reset/";

export const useResetUsers = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetUsers = async () => {
    if (!window.confirm("Are you sure you want to delete all users?")) return;

    try {
      setLoading(true);
      setError("");

      const res = await fetch(API_RESET, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to reset users");

      return true; // success
    } catch (err) {
      setError(err.message);
      return false; // failed
    } finally {
      setLoading(false);
    }
  };

  return { resetUsers, loading, error };
};
