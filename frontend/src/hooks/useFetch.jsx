import { useState } from "react";

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (body = null) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url, {
        ...options,
        body: body ? JSON.stringify(body) : null,
      });

      if (!res.ok) throw new Error("Request failed");

      const json = await res.json();
      setData(json);
      return json;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
};
