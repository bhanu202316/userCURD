import PropTypes from "prop-types";

const UserCard = ({ user, onEdit, onDelete, loading }) => {
  return (
    <div className="user-card">
      <div className="user-info">
        <h3>{user.name}</h3>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Age:</strong> {user.age}
        </p>
      </div>
      <div className="user-actions">
        <button
          onClick={() => onEdit(user)}
          className="btn btn-edit"
          disabled={loading}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user._id)}
          className="btn btn-delete"
          disabled={loading}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

UserCard.propTypes = {
  user: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    age: PropTypes.number.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default UserCard;



