import { Link } from 'react-router-dom';
import './FacultyCard.css';

const FacultyCard = ({ faculty }) => {
  const { _id, name, designation, department, office, email, verificationStatus } = faculty;

  const isVerified = verificationStatus === 'VERIFIED';

  return (
    <Link to={`/faculty/${_id}`} className="faculty-card card">
      <div className="card-body">
        <div className="faculty-card-header">
          <div className="faculty-avatar">
            <span>👤</span>
          </div>
          <div className="faculty-card-info">
            <h3 className="faculty-card-title">{name}</h3>
            {designation && (
              <p className="faculty-designation">{designation}</p>
            )}
          </div>
        </div>

        <div className="faculty-card-details">
          {department && (
            <div className="faculty-detail">
              <span className="detail-label">Department:</span>
              <span className="detail-value">
                {department.name || department}
              </span>
            </div>
          )}

          {office && (
            <div className="faculty-detail">
              <span className="detail-label">Office:</span>
              <span className="detail-value">{office}</span>
            </div>
          )}

          {email && (
            <div className="faculty-detail">
              <span className="detail-label">Email:</span>
              <span className="detail-value faculty-email">{email}</span>
            </div>
          )}
        </div>

        <div className="faculty-card-footer">
          {isVerified ? (
            <span className="verification-badge badge-success badge">
              ✓ Verified
            </span>
          ) : (
            <span className="verification-badge badge-warning badge">
              ⚠ Pending Verification
            </span>
          )}
          <span className="view-faculty-link">View Profile →</span>
        </div>
      </div>
    </Link>
  );
};

export default FacultyCard;
