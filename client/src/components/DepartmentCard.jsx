import { Link } from 'react-router-dom';
import './DepartmentCard.css';

const DepartmentCard = ({ department }) => {
  const { _id, name, code, description, block, floor, establishedYear } = department;

  return (
    <Link to={`/departments/${_id}`} className="department-card card">
      <div className="card-body">
        <div className="department-card-header">
          <span className="department-icon">📚</span>
          <div className="department-card-info">
            <h3 className="department-card-title">{name}</h3>
            {code && (
              <span className="department-card-code badge badge-secondary">
                {code}
              </span>
            )}
          </div>
        </div>

        {description && (
          <p className="department-card-description">{description}</p>
        )}

        <div className="department-card-details">
          {block && (
            <div className="department-detail">
              <span className="detail-label">Block:</span>
              <span className="detail-value">{block.name || block}</span>
            </div>
          )}

          {floor && (
            <div className="department-detail">
              <span className="detail-label">Floor:</span>
              <span className="detail-value">{floor.name || floor}</span>
            </div>
          )}

          {establishedYear && (
            <div className="department-detail">
              <span className="detail-label">Established:</span>
              <span className="detail-value">{establishedYear}</span>
            </div>
          )}
        </div>

        <div className="department-card-footer">
          <span className="view-department-link">View Department →</span>
        </div>
      </div>
    </Link>
  );
};

export default DepartmentCard;
