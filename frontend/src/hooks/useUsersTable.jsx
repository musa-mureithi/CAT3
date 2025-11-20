import { useEffect, useState } from "react";
import { useFetch } from "./useFetch";

const API_URL = "http://localhost:8000/API/registrations/";

export const useUsersTable = () => {
  const { data, loading, error, fetchData } = useFetch(API_URL, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  const [users, setUsers] = useState([]);

  // Fetch users on mount
  useEffect(() => {
    const getUsers = async () => {
      const result = await fetchData();
      setUsers(result || []);
    };
    getUsers();
  }, []);

  return { users, setUsers, loading, error, fetchData };
};
