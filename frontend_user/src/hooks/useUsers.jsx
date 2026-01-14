import { useState, useEffect, useCallback } from "react";
import { getUsers, deleteUser } from "../services/api";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data, error: fetchError } = await getUsers();
      if (fetchError) {
        setError(fetchError);
      } else {
        setUsers(data || []);
      }
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }, []);

  
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  
  const removeUser = useCallback(async (id) => {
    setLoading(true);
    setError("");
    try {
      const { error: deleteError } = await deleteUser(id);
      if (deleteError) {
        setError(deleteError);
        return false;
      } else {
        setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
        return true;
      }
    } catch (err) {
      setError("Failed to delete user");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  
  const addUser = useCallback((user) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  }, []);

  const updateUserInList = useCallback((updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user._id === updatedUser._id ? updatedUser : user
      )
    );
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    removeUser,
    addUser,
    updateUserInList,
    setError,
  };
};



