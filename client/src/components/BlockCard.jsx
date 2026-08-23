import { Link } from 'react-router-dom';
import './BlockCard.css';

const BlockCard = ({ block }) => {
  const { _id, name, code, description, totalFloors, location } = block;

  return (
    <Link to={`/blocks/${_id}`} className="block-card card">
      <div className="card-body">
        <div className="block-card-header">
          <span className="block-icon">🏢</span>
          <div className="block-card-info">
            <h3 className="block-card-title">{name}</h3>
            {code && (
              <span className="block-card-code badge badge-secondary">
                {code}
              </span>
            )}
          </div>
        </div>

        {description && (
          <p className="block-card-description">{description}</p>
        )}

        {totalFloors && (
          <div className="block-card-meta">
            <span className="meta-label">Floors:</span>
            <span className="meta-value">{totalFloors}</span>
          </div>
        )}

        <div className="block-card-footer">
          <span className="explore-link">Explore Block →</span>
        </div>
      </div>
    </Link>
  );
};

export default BlockCard;
