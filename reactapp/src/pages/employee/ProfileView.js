export default function ProfileView() {
  return (
    <div className="page-container">
      <div className="card">
        <h3>Employee Profile</h3>

        <div className="info-box">
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Role:</strong> Software Engineer</p>
          <p><strong>Experience:</strong> 3 Years</p>
          <p><strong>Skills:</strong> React, Node.js</p>
        </div>

        <button className="btn">Update Profile</button>
      </div>
    </div>
  );
}
