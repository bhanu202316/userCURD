import PropTypes from "prop-types";
import UserCard from "./UserCard";

const UserList = ({ users, loading, onEdit, onDelete }) => {
  if (loading && !users.length) {
    return <div className="loading">Loading users...</div>;
  }

  if (!loading && users.length === 0) {
    return (
      <div className="no-users">
        No users found. Add a user to get started!
      </div>
    );
  }

  return (
    <div className="users-grid">
      {users.map((user) => (
        <UserCard
          key={user._id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
          loading={loading}
        />
      ))}
    </div>
  );
};

UserList.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      age: PropTypes.number.isRequired,
    })
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UserList;



