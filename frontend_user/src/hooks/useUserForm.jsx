import { useEffect, useRef, useState, useCallback } from "react";
import { createUser, updateUser } from "../services/api";

const initialFormData = {
  name: "",
  email: "",
  age: "",
};

export const useUserForm = (onSuccess, onAddUser, onUpdateUser) => {
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const successTimerRef = useRef(null);

  useEffect(() => {
    if (!success) return;

    if (successTimerRef.current) {
      clearTimeout(successTimerRef.current);
    }

    successTimerRef.current = setTimeout(() => {
      setSuccess("");
      successTimerRef.current = null;
    }, 3000);

    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
        successTimerRef.current = null;
      }
    };
  }, [success]);

 
  const handleInputChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: name === "age" ? (value === "" ? "" : parseInt(value)) : value,
      }));
      
      if (error) setError("");
    },
    [error]
  );

  
  const validateForm = useCallback(() => {
    if (!formData.name.trim()) {
      setError("Name is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.age || formData.age < 1) {
      setError("Age must be a positive number");
      return false;
    }
    return true;
  }, [formData]);


  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (!validateForm()) {
        return;
      }

      setLoading(true);

      try {
        if (editingId) {
          
          const { data, error: updateError } = await updateUser(
            editingId,
            formData
          );
          if (updateError) {
            setError(updateError);
          } else {
            setSuccess("User updated successfully!");
            onUpdateUser(data);
            resetForm();
            if (onSuccess) onSuccess();
          }
        } else {
          // Create new user
          const { data, error: createError } = await createUser(formData);
          if (createError) {
            setError(createError);
          } else {
            setSuccess("User created successfully!");
            onAddUser(data);
            resetForm();
            if (onSuccess) onSuccess();
          }
        }
      } catch (err) {
        setError("An unexpected error occurred");
      } finally {
        setLoading(false);
      }
    },
    [formData, editingId, validateForm, onAddUser, onUpdateUser, onSuccess]
  );


  const setFormForEdit = useCallback((user) => {
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age,
    });
    setEditingId(user._id);
    setError("");
    setSuccess("");
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setEditingId(null);
  }, []);

  const handleCancel = useCallback(() => {
    resetForm();
    setError("");
    setSuccess("");
  }, [resetForm]);

  return {
    formData,
    editingId,
    loading,
    error,
    success,
    handleInputChange,
    handleSubmit,
    setFormForEdit,
    handleCancel,
    resetForm,
    setError,
    setSuccess,
  };
};
