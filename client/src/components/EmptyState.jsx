import { Link } from 'react-router-dom';
import './EmptyState.css';

const EmptyState = ({ 
  title = 'No results found', 
  message = 'Try adjusting your search or filters',
  actionLabel,
  actionLink 
}) => {
  return (
    <div className="empty-state">
      <span className="empty-icon">🔍</span>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-message">{message}</p>
      {actionLabel && actionLink && (
        <Link to={actionLink} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
