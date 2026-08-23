import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
const Blocks = () => <div className="container"><h1>Blocks Directory</h1></div>;
const Departments = () => <div className="container"><h1>Departments Directory</h1></div>;
const Faculty = () => <div className="container"><h1>Faculty Directory</h1></div>;
const Facilities = () => <div className="container"><h1>Facilities Directory</h1></div>;
const Search = () => <div className="container"><h1>Search</h1></div>;
const LocationDetail = () => <div className="container"><h1>Location Detail</h1></div>;

function App() {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blocks" element={<Blocks />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/search" element={<Search />} />
          <Route path="/location/:id" element={<LocationDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
