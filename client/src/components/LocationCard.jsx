import { Link } from 'react-router-dom';
import { locationTypeIcons } from '../constants/locationTypes.js';
import './LocationCard.css';

const LocationCard = ({ location }) => {
  const {
    _id,
    name,
    type,
    block,
    floor,
    room,
    department,
    description,
    verificationStatus,
  } = location;

  const icon = locationTypeIcons[type] || '📍';
  
  const isVerified = verificationStatus === 'VERIFIED';

  return (
    <Link to={`/location/${_id}`} className="location-card card">
      <div className="card-body">
        <div className="location-card-header">
          <span className="location-icon">{icon}</span>
          <div className="location-card-info">
            <h3 className="location-card-title">{name}</h3>
            <span className="location-card-type badge badge-primary">
              {type}
            </span>
          </div>
        </div>

        {description && (
          <p className="location-card-description">{description}</p>
        )}

        <div className="location-card-details">
          {block && (
            <div className="location-detail">
              <span className="detail-label">Block:</span>
              <span className="detail-value">{block.name || block}</span>
            </div>
          )}

          {floor && (
            <div className="location-detail">
              <span className="detail-label">Floor:</span>
              <span className="detail-value">{floor.name || floor}</span>
            </div>
          )}

          {room && (
            <div className="location-detail">
              <span className="detail-label">Room:</span>
              <span className="detail-value">{room}</span>
            </div>
          )}

          {department && (
            <div className="location-detail">
              <span className="detail-label">Department:</span>
              <span className="detail-value">
                {department.name || department}
              </span>
            </div>
          )}
        </div>

        <div className="location-card-footer">
          {isVerified ? (
            <span className="verification-badge badge-success badge">
              ✓ Verified
            </span>
          ) : (
            <span className="verification-badge badge-warning badge">
              ⚠ Pending Verification
            </span>
          )}
          <span className="view-details-link">View Details →</span>
        </div>
      </div>
    </Link>
  );
};

export default LocationCard;
