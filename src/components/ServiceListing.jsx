import React, { useState, useMemo } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

const styles = {
  servicesContainer: {
    fontFamily: "'Poppins', sans-serif",
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: '40px 20px',
    width: '100%',
    boxSizing: 'border-box',
    background: 'rgba(255, 255, 255, 0.10)',
    backdropFilter: 'blur(24px)',
    borderRadius: '24px',
    boxShadow: '0 12px 40px rgba(219, 214, 214, 0.75)',
    margin: '40px auto',
    color: '#fff',
  },
  heading: {
    marginBottom: '20px',
    textAlign: 'center',
    fontWeight: '800',
    fontSize: '2.8rem',
    backgroundImage: 'linear-gradient(45deg, #d9d9d9ff, #8ac6ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '1.2px',
    userSelect: 'none',
  },
  filterSortContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    marginBottom: '28px',
    width: '100%',
    maxWidth: '1100px',
  },
  filterInput: {
    padding: '8px 12px',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1.5px solid #2b2c2dff',
    outline: 'none',
    color: '#333',
    width: '220px',
  },
sortSelect: {
  padding: '10px 16px',
  fontSize: '1rem',
  borderRadius: '12px',
  border: '2px solid #f3f9ffff',
  backgroundColor: 'rgba(86, 170, 255, 0.1)',
  color: '#c2c0c0ff',
  cursor: 'pointer',
  minWidth: '180px',
  boxShadow: '0 4px 12px rgba(249, 249, 249, 0.3)',
  transition: 'all 0.3s ease',
  outline: 'none',
  appearance: 'none', 
  
},
sortSelectHoverFocus: {
  borderColor: '#ebedefff',
  backgroundColor: 'rgba(75, 150, 219, 0.15)',
  boxShadow: '0 6px 20px rgba(242, 242, 242, 0.45)',
},

  servicesList: {
    display: 'flex',
    overflowX: 'auto',
    gap: '32px',
    justifyContent: 'flex-start',
    width: '100%',
    maxWidth: '1100px',
    paddingBottom: '16px',
    scrollbarWidth: 'thin',
    scrollbarColor: '#8999a8ff rgba(255,255,255,0.2)',
    scrollSnapType: 'x mandatory',
  },
     serviceCard: {
    scrollSnapAlign: 'center',
    background: 'rgba(255, 255, 255, 0.14)',
    backdropFilter: 'blur(16px)',
    borderRadius: '22px',
    boxShadow: '0 6px 22px rgba(219, 214, 214, 0.5)',
    padding: '28px 24px',
    width: '400px', 
    minHeight: '160px', 
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    border: '1.8px solid rgba(187, 187, 187, 0.25)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
    cursor: 'pointer',
  },
  serviceCardHover: {
    transform: 'translateY(-10px) scale(1.04)',
    boxShadow: '0 14px 40px rgba(240, 241, 241, 0.35)',
    borderColor: '#f2eeeeff',
  },
  serviceTitle: {
    marginTop: 0,
    fontSize: '1.6rem',
    fontWeight: '800',
    marginBottom: '10px',
    color: '#b0b3b7ff',
    letterSpacing: '0.3px',
    textShadow: '0 0 8px #56aaff44',
  },
  serviceDescription: {
    margin: 0,
    fontSize: '1rem',
    color: '#e0e6f9',
    lineHeight: 1.4,
    letterSpacing: '0.15px',
  },
};

const services = [
  {
    title: 'Skill Exchange',
    description:
      'Offer and learn new skills directly from community members using the time-banking model.',
  },
  {
    title: 'Home Assistance',
    description:
      'Get help with household chores, repairs, and daily tasks by trading time credits.',
  },
  {
    title: 'Tutoring & Classes',
    description:
      'Access or provide educational sessions—everything from academics to hobbies—using your earned hours.',
  },
  {
    title: 'Technology Support',
    description:
      'Receive or offer troubleshooting, device setup, and digital know-how for time credits.',
  },
  {
    title: 'Health & Wellness',
    description:
      'Gain or share wellness services such as yoga, meditation, and personal fitness training, paid with time not money.',
  },
  {
    title: 'Event Organization',
    description:
      'Offer skills in planning or participate in organizing community and personal events through time-banking.',
  },
];

export default function ServiceListing() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [filterText, setFilterText] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredServices = useMemo(() => {
    let filtered = services.filter(({ title, description }) =>
      title.toLowerCase().includes(filterText.toLowerCase()) ||
      description.toLowerCase().includes(filterText.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    });

    return filtered;
  }, [filterText, sortOrder]);

  return (
    <>
      <Navbar />
      <div style={styles.servicesContainer}>
        <h2 style={styles.heading}>Our Services</h2>

        <div style={styles.filterSortContainer}>
          <input
            type="text"
            placeholder="Filter services..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            style={styles.filterInput}
          />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={styles.sortSelect}
          >
            <option value="asc">Sort: A to Z</option>
            <option value="desc">Sort: Z to A</option>
          </select>
        </div>

        <div style={styles.servicesList}>
          {filteredServices.map((service, index) => (
            <div
              key={service.title}
              style={{
                ...styles.serviceCard,
                ...(hoverIndex === index ? styles.serviceCardHover : {}),
              }}
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <h3 style={styles.serviceTitle}>{service.title}</h3>
              <p style={styles.serviceDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
