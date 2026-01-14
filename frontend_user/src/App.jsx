import { useCallback } from "react";
import { useUsers } from "./hooks/useUsers";
import { useUserForm } from "./hooks/useUserForm";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const {
    users,
    loading: usersLoading,
    error: usersError,
    removeUser,
    addUser,
    updateUserInList,
    setError: setUsersError,
  } = useUsers();

  const handleUserAdd = useCallback(
    (user) => {
      addUser(user);
    },
    [addUser]
  );

  const handleUserUpdate = useCallback(
    (user) => {
      updateUserInList(user);
    },
    [updateUserInList]
  );

  const {
    formData,
    editingId,
    loading: formLoading,
    error: formError,
    success: formSuccess,
    handleInputChange,
    handleSubmit,
    setFormForEdit,
    handleCancel,
    setError: setFormError,
    setSuccess: setFormSuccess,
  } = useUserForm(null, handleUserAdd, handleUserUpdate);

  const handleEdit = useCallback(
    (user) => {
      setFormForEdit(user);
    },
    [setFormForEdit]
  );

  const handleDelete = useCallback(
    async (id) => {
      if (!window.confirm("Are you sure you want to delete this user?")) {
        return;
      }

      const success = await removeUser(id);
      if (success) {
        setFormSuccess("User deleted successfully!");
        
        setTimeout(() => {
          setFormSuccess("");
        }, 3000);
      } else {
        setFormError(usersError || "Failed to delete user");
      }
    },
    [removeUser, usersError, setFormSuccess, setFormError]
  );

  const loading = usersLoading || formLoading;
  const error = formError || usersError;

  return (
    <div className="app">
      <div className="container">
        <h1>User Management System</h1>

        <UserForm
          formData={formData}
          editingId={editingId}
          loading={loading}
          error={error}
          success={formSuccess}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        <div className="users-container">
          <h2>Users List</h2>
          <UserList
            users={users}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
