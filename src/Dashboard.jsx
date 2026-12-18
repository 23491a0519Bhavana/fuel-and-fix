
import { useState, useEffect } from 'react';
import './Dashboard.css';
import FuelRequest from './fuelrequest';
import RepairRequest from './repairrequest';

function Dashboard({ userName, onLogout }) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [filter, setFilter] = useState('All');
  const [showProfile, setShowProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [profile, setProfile] = useState(() => ({
    name: localStorage.getItem('fuelFixUserName') || userName || '',
    email: localStorage.getItem('fuelFixUserEmail') || '',
    phone: localStorage.getItem('fuelFixUserPhone') || ''
  }));

  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fuelFixRequests')) || [];
    } catch {
      return [];
    }
  });

  // Save customer requests
  useEffect(() => {
    localStorage.setItem(
      'fuelFixRequests',
      JSON.stringify(requests)
    );
  }, [requests]);

  // Receive provider updates from another browser tab
  useEffect(() => {
    const syncRequests = (event) => {
      if (event.key === 'fuelFixRequests' && event.newValue) {
        try {
          const updatedRequests = JSON.parse(event.newValue);
          setRequests(updatedRequests);

          setSelectedRequest((current) => {
            if (!current) return null;

            return updatedRequests.find(
              (request) => request.id === current.id
            ) || null;
          });
        } catch {
          console.log('Unable to sync requests.');
        }
      }
    };

    window.addEventListener('storage', syncRequests);

    return () => {
      window.removeEventListener('storage', syncRequests);
    };
  }, []);

  // Update profile input fields
  const handleProfileChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));

    setProfileSaved(false);
  };

  // Save customer profile
  const handleProfileSave = (event) => {
    event.preventDefault();

    localStorage.setItem('fuelFixUserName', profile.name.trim());
    localStorage.setItem('fuelFixUserEmail', profile.email.trim());
    localStorage.setItem('fuelFixUserPhone', profile.phone.trim());

    setProfile((previous) => ({
      ...previous,
      name: previous.name.trim(),
      email: previous.email.trim(),
      phone: previous.phone.trim()
    }));

    setProfileSaved(true);
  };

  // Submit a new request
  const handleRequestSubmit = (newRequest) => {
    const requestWithDetails = {
      ...newRequest,
      id: 'FF' + Date.now(),
      date: new Date().toLocaleString('en-IN'),
      status: 'Submitted'
    };

    setRequests((previous) => [
      ...previous,
      requestWithDetails
    ]);

    setCurrentPage('dashboard');
    setShowProfile(false);
  };

  // Cancel a request
  const cancelRequest = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this request?'
    );

    if (!confirmed) return;

    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status: 'Cancelled' }
          : request
      )
    );

    setSelectedRequest(null);
  };

  // Filter requests
  const filteredRequests = [...requests]
    .reverse()
    .filter((request) => {
      if (filter === 'Fuel') {
        return request.service === 'Fuel Delivery';
      }

      if (filter === 'Repair') {
        return request.service === 'Vehicle Repair';
      }

      return true;
    });

  // Fuel request page
  if (currentPage === 'fuel') {
    return (
      <FuelRequest
        onSubmit={handleRequestSubmit}
        onBack={() => setCurrentPage('dashboard')}
      />
    );
  }

  // Repair request page
  if (currentPage === 'repair') {
    return (
      <RepairRequest
        onSubmit={handleRequestSubmit}
        onBack={() => setCurrentPage('dashboard')}
      />
    );
  }

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <h2>Fuel <span>&</span> Fix</h2>

        <nav>
          <a
            href="#overview"
            onClick={() => setShowProfile(false)}
          >
            Overview
          </a>

          <a
            href="#fuel"
            onClick={(e) => {
              e.preventDefault();
              setShowProfile(false);
              setCurrentPage('fuel');
            }}
          >
            Fuel Delivery
          </a>

          <a
            href="#repair"
            onClick={(e) => {
              e.preventDefault();
              setShowProfile(false);
              setCurrentPage('repair');
            }}
          >
            Vehicle Repair
          </a>

          <a
            href="#requests"
            onClick={() => setShowProfile(false)}
          >
            My Requests
          </a>

          <a
            href="#profile"
            onClick={(e) => {
              e.preventDefault();
              setShowProfile(true);
            }}
          >
            My Profile
          </a>
        </nav>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-main">

        {!showProfile ? (
          <>
            <div className="dashboard-header">
              <div>
                <h1>Welcome, {profile.name || userName}!</h1>
                <p>Your roadside assistance dashboard</p>
              </div>

              <div className="user-avatar">
                {(profile.name || userName || 'U')
                  .charAt(0).toUpperCase()}
              </div>
            </div>

            <section className="dashboard-welcome" id="overview">
              <h2>Need help on the road?</h2>
              <p>Choose a service to get started.</p>
            </section>

            <h2 className="dashboard-heading">Our Services</h2>

            <div className="dashboard-services">
              <article className="dashboard-card">
                <div className="dashboard-icon">⛽</div>
                <h3>Emergency Fuel Delivery</h3>
                <p>
                  Request petrol or diesel when your vehicle runs
                  low on fuel.
                </p>
                <button onClick={() => setCurrentPage('fuel')}>
                  Request Fuel →
                </button>
              </article>

              <article className="dashboard-card">
                <div className="dashboard-icon">🔧</div>
                <h3>Vehicle Repair</h3>
                <p>
                  Get assistance for flat tyres, engine issues
                  and breakdowns.
                </p>
                <button onClick={() => setCurrentPage('repair')}>
                  Book a Mechanic →
                </button>
              </article>
            </div>

            <section className="request-section" id="requests">
              <h2>My Recent Requests</h2>

              <p className="request-count">
                Total Requests: {requests.length}
              </p>

              <div className="request-filters">
                <button
                  className={filter === 'All' ? 'active-filter' : ''}
                  onClick={() => setFilter('All')}
                >
                  All
                </button>

                <button
                  className={filter === 'Fuel' ? 'active-filter' : ''}
                  onClick={() => setFilter('Fuel')}
                >
                  Fuel
                </button>

                <button
                  className={filter === 'Repair' ? 'active-filter' : ''}
                  onClick={() => setFilter('Repair')}
                >
                  Repair
                </button>
              </div>

              {filteredRequests.length === 0 ? (
                <p>No requests found in this category.</p>
              ) : (
                filteredRequests.map((request) => (
                  <div className="request-item" key={request.id}>
                    <h3>
                      {request.service === 'Fuel Delivery' ? '⛽' : '🔧'}{' '}
                      {request.service}
                    </h3>

                    <p>Request ID: {request.id}</p>
                    <p>
                      Date: {request.date || 'Previously submitted'}
                    </p>

                    {request.service === 'Fuel Delivery' ? (
                      <p>
                        {request.fuelType} · {request.quantity} litres ·{' '}
                        {request.vehicleType}
                      </p>
                    ) : (
                      <p>
                        {request.problemType} · {request.vehicleType}
                      </p>
                    )}

                    <p>Location: {request.location}</p>

                    <span className="request-status">
                      {request.status}
                    </span>

                    <div className="request-actions">
                      <button
                        className="view-details-btn"
                        onClick={() => setSelectedRequest(request)}
                      >
                        View Details
                      </button>

                      {request.status !== 'Cancelled' &&
                        request.status !== 'Completed' &&
                        request.status !== 'Rejected' && (
                          <button
                            className="cancel-request-btn"
                            onClick={() => cancelRequest(request.id)}
                          >
                            Cancel Request
                          </button>
                        )}
                    </div>
                  </div>
                ))
              )}
            </section>
          </>
        ) : (
          /* CUSTOMER PROFILE */
          <section
            id="profile"
            style={{
              maxWidth: '750px',
              margin: '30px auto',
              padding: '30px',
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 5px 20px rgba(20,45,80,0.06)'
            }}
          >
            <h1 style={{ color: '#172b4d', marginBottom: '8px' }}>
              My Profile
            </h1>

            <p style={{ color: '#64748b', marginBottom: '28px' }}>
              View and update your personal information.
            </p>

            <form onSubmit={handleProfileSave}>
              <div style={{ marginBottom: '22px' }}>
                <label
                  htmlFor="profile-name"
                  style={{
                    display: 'block',
                    marginBottom: '9px',
                    fontWeight: '600',
                    color: '#344b67'
                  }}
                >
                  Full Name
                </label>

                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleProfileChange}
                  required
                  style={profileInputStyle}
                  placeholder="Enter your full name"
                />
              </div>

              <div style={{ marginBottom: '22px' }}>
                <label
                  htmlFor="profile-email"
                  style={{
                    display: 'block',
                    marginBottom: '9px',
                    fontWeight: '600',
                    color: '#344b67'
                  }}
                >
                  Email Address
                </label>

                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  style={profileInputStyle}
                  placeholder="Enter your email address"
                />
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label
                  htmlFor="profile-phone"
                  style={{
                    display: 'block',
                    marginBottom: '9px',
                    fontWeight: '600',
                    color: '#344b67'
                  }}
                >
                  Phone Number
                </label>

                <input
                  id="profile-phone"
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  style={profileInputStyle}
                  placeholder="Enter your phone number"
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: '13px 25px',
                  background: '#153b65',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '9px',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Save Profile
              </button>

              {profileSaved && (
                <p
                  style={{
                    color: '#16834a',
                    fontWeight: '600',
                    marginTop: '18px'
                  }}
                >
                  Profile updated successfully!
                </p>
              )}
            </form>

            <button
              onClick={() => setShowProfile(false)}
              style={{
                display: 'block',
                marginTop: '25px',
                padding: '11px 20px',
                background: '#eef2f7',
                color: '#344b67',
                border: 'none',
                borderRadius: '9px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              ← Back to Dashboard
            </button>
          </section>
        )}
      </main>

      {selectedRequest && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedRequest(null)}
        >
          <div
            className="login-modal request-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedRequest(null)}
            >
              ×
            </button>

            <h2>Request Details</h2>

            <p>
              <strong>Request ID:</strong> {selectedRequest.id}
            </p>
            <p>
              <strong>Service:</strong> {selectedRequest.service}
            </p>
            <p>
              <strong>Date:</strong>{' '}
              {selectedRequest.date || 'Previously submitted'}
            </p>
            <p>
              <strong>Customer:</strong> {selectedRequest.customerName}
            </p>
            <p>
              <strong>Vehicle:</strong> {selectedRequest.vehicleType}
            </p>

            {selectedRequest.service === 'Fuel Delivery' ? (
              <>
                <p>
                  <strong>Fuel Type:</strong> {selectedRequest.fuelType}
                </p>
                <p>
                  <strong>Quantity:</strong> {selectedRequest.quantity} litres
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Problem:</strong> {selectedRequest.problemType}
                </p>
                <p>
                  <strong>Description:</strong>{' '}
                  {selectedRequest.description || 'Not provided'}
                </p>
              </>
            )}

            <p>
              <strong>Location:</strong> {selectedRequest.location}
            </p>
            <p>
              <strong>Phone:</strong> {selectedRequest.phone}
            </p>
            <p>
              <strong>Status:</strong> {selectedRequest.status}
            </p>

            <button
              className="modal-submit"
              onClick={() => setSelectedRequest(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const profileInputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px',
  border: '1px solid #cbd5e1',
  borderRadius: '9px',
  fontSize: '15px',
  background: '#f8fafc',
  color: '#172b4d'
};

export default Dashboard;
