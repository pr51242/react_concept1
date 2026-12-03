const UserProfile = ({ user, skills, isActive }) => {
  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h2>{user.name}</h2>

        <h5>City: {user.city}</h5>

        <h5>Skills:</h5>

        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>

        <p>
          Status: {isActive ? "Active" : "Inactive"}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;