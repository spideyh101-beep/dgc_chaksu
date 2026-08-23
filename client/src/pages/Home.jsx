import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import LocationCard from '../components/LocationCard';
import BlockCard from '../components/BlockCard';
import DepartmentCard from '../components/DepartmentCard';
import FacultyCard from '../components/FacultyCard';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import useLocations from '../hooks/useLocations';
import useBlocks from '../hooks/useBlocks';
import useDepartments from '../hooks/useDepartments';
import useFaculty from '../hooks/useFaculty';
import './Home.css';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { locations, loading: locationsLoading } = useLocations();
  const { blocks, loading: blocksLoading } = useBlocks();
  const { departments, loading: departmentsLoading } = useDepartments();
  const { faculty, loading: facultyLoading } = useFaculty();

  const popularLocations = locations?.slice(0, 6) || [];
  const recentBlocks = blocks?.slice(0, 4) || [];
  const recentDepartments = departments?.slice(0, 3) || [];

  const handleSearch = (query) => {
    setSearchQuery(query);
    window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };

  const isLoading = locationsLoading || blocksLoading || departmentsLoading || facultyLoading;

  if (isLoading) {
    return (
      <div className="home-page">
        <LoadingState message="Loading campus information..." />
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="highlight">DGC Chakshu</span>
            </h1>
            <p className="hero-tagline">See • Find • Navigate</p>
            <p className="hero-description">
              Find anything on campus. Your digital guide to Dronacharya Government College.
            </p>
            
            <div className="hero-search">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Search rooms, departments, labs, faculty..."
                initialValue={searchQuery}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Categories */}
      <section className="quick-access-section section">
        <div className="container">
          <h2 className="section-title">Quick Access</h2>
          <div className="quick-access-grid grid grid-cols-2 md:grid-cols-4">
            <Link to="/blocks" className="quick-access-card card">
              <div className="quick-access-icon">🏢</div>
              <h3>Blocks</h3>
              <p>Browse campus buildings</p>
            </Link>
            <Link to="/departments" className="quick-access-card card">
              <div className="quick-access-icon">📚</div>
              <h3>Departments</h3>
              <p>Academic departments</p>
            </Link>
            <Link to="/faculty" className="quick-access-card card">
              <div className="quick-access-icon">👨‍🏫</div>
              <h3>Faculty</h3>
              <p>Find faculty members</p>
            </Link>
            <Link to="/facilities" className="quick-access-card card">
              <div className="quick-access-icon">🔬</div>
              <h3>Facilities</h3>
              <p>Campus facilities</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      {popularLocations.length > 0 && (
        <section className="locations-section section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Popular Locations</h2>
              <Link to="/search" className="view-all-link">View All →</Link>
            </div>
            <div className="locations-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {popularLocations.map((location) => (
                <LocationCard key={location._id} location={location} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Campus Blocks */}
      {recentBlocks.length > 0 && (
        <section className="blocks-section section bg-surface">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Campus Blocks</h2>
              <Link to="/blocks" className="view-all-link">View All →</Link>
            </div>
            <div className="blocks-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {recentBlocks.map((block) => (
                <BlockCard key={block._id} block={block} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Departments */}
      {recentDepartments.length > 0 && (
        <section className="departments-section section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Departments</h2>
              <Link to="/departments" className="view-all-link">View All →</Link>
            </div>
            <div className="departments-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {recentDepartments.map((dept) => (
                <DepartmentCard key={dept._id} department={dept} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-card card">
            <div className="cta-content">
              <h2>Can't find what you're looking for?</h2>
              <p>Use our comprehensive search to find any location on campus.</p>
              <Link to="/search" className="btn btn-primary btn-lg">
                Search Campus
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
