import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './UserDetail.css';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading user details...</p>
      </div>
    );
  }

  return (
    <div className="user-detail-container">
      <Link to="/" className="back-link">
        ← Back to Dashboard
      </Link>
      
      <div className="user-card">
        <h2>{user.name}</h2>

        <div className="info-table-container">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="table-label">Username</span></td>
                <td>{user.username}</td>
              </tr>
              <tr>
                <td><span className="table-label">Email</span></td>
                <td>
                    <a href={`mailto:${user.email}`} className="table-link">
                      {user.email}
                    </a>
                  </td>
              </tr>
              <tr>
                <td><span className="table-label">Phone</span></td>
                <td>
                  <a href={`tel:${user.phone}`} className="table-link">
                    {user.phone}
                  </a>
                </td>
              </tr>
              <tr>
                <td><span className="table-label">Website</span></td>
                <td>
                  <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="table-link">
                    {user.website}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="info-table-container">
          <h3 className="section-title">Company</h3>
          <table className="detail-table">
            <tbody>
              <tr>
                <td><span className="table-label">Name</span></td>
                <td>{user.company.name}</td>
              </tr>
              <tr>
                <td><span className="table-label">Catch Phrase</span></td>
                <td>{user.company.catchPhrase}</td>
              </tr>
              <tr>
                <td><span className="table-label">BS</span></td>
                <td>{user.company.bs}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="info-table-container">
          <h3 className="section-title">Address</h3>
          <table className="detail-table">
            <tbody>
              <tr>
                <td><span className="table-label">Street</span></td>
                <td>{user.address.street}</td>
              </tr>
              <tr>
                <td><span className="table-label">Suite</span></td>
                <td>{user.address.suite}</td>
              </tr>
              <tr>
                <td><span className="table-label">City</span></td>
                <td>{user.address.city}</td>
              </tr>
              <tr>
                <td><span className="table-label">Zipcode</span></td>
                <td>{user.address.zipcode}</td>
              </tr>
              <tr>
                <td><span className="table-label">Geo Coordinates</span></td>
                <td className="geo-cell">
                  <span className="geo-lat">{user.address.geo.lat}</span>, 
                  <span className="geo-lng">{user.address.geo.lng}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
