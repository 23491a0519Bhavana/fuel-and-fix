
import { useEffect, useState } from 'react';
import './providerdashboard.css';

function ProviderDashboard() {
  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fuelFixRequests')) || [];
    } catch {
      return [];
    }
  });

  const [activeFilter, setActiveFilter] = useState('All Requests');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === 'fuelFixRequests') {
        try {
          setRequests(JSON.parse(event.newValue) || []);
        } catch {
          setRequests([]);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updateStatus = (id, newStatus) => {
    setRequests((previousRequests) => {
      const updatedRequests = previousRequests.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      );

      localStorage.setItem(
        'fuelFixRequests',
        JSON.stringify(updatedRequests)
      );

      return updatedRequests;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('fuelFixLoggedIn');
    localStorage.removeItem('fuelFixUserName');
    localStorage.removeItem('fuelFixUserRole');
    window.location.reload();
  };

  const filters = [
    'All Requests',
    'Fuel Requests',
    'Repair Requests',
    'Pending Requests',
    'Completed Requests',
    'Cancelled Requests'
  ];

  // FILTER REQUESTS
  const filteredRequests = requests.filter((request) => {
    switch (activeFilter) {
      case 'Fuel Requests':
        return request.service === 'Fuel Delivery';

      case 'Repair Requests':
        return request.service === 'Vehicle Repair';

      case 'Pending Requests':
        return request.status === 'Submitted';

      case 'Completed Requests':
        return request.status === 'Completed';

      case 'Cancelled Requests':
        return request.status === 'Cancelled';

      default:
        return true;
    }
  });

  // SEARCH REQUESTS
  const searchedRequests = filteredRequests.filter((request) => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    const searchableDetails = [
      ...Object.values(request),
      request.id,
      request.service
    ];

    return searchableDetails.some((value) =>
      String(value ?? '').toLowerCase().includes(search)
    );
  });

  // STATUS COLORS
  const getStatusClass = (status) => {
    switch (status) {
      case 'Accepted':
        return 'accepted';
      case 'In Progress':
        return 'in-progress';
      case 'Completed':
        return 'completed';
      case 'Rejected':
        return 'rejected';
      case 'Cancelled':
        return 'cancelled';
      default:
        return 'submitted';
    }
  };

  // CUSTOMER DETAILS
  const renderRequestDetails = (request) => {
    const excludedFields = ['id', 'date', 'status', 'service'];

    return Object.entries(request)
      .filter(([key, value]) =>
        !excludedFields.includes(key) &&
        value !== null &&
        value !== undefined &&
        value !== ''
      )
      .map(([key, value]) => (
        <p key={key} className="provider-detail">
          <strong>
            {key
              .replace(/([A-Z])/g, ' $1')
              .replace(/^./, (letter) => letter.toUpperCase())}:
          </strong>{' '}
          {String(value)}
        </p>
      ));
  };

  // FILTER BUTTON DESIGN
  const filterButtonStyle = (filter) => ({
    width: '100%',
    minHeight: '58px',
    padding: '14px 18px',
    borderRadius: '10px',
    border: activeFilter === filter
      ? '1px solid #153b65'
      : '1px solid #dce4ee',
    background: activeFilter === filter ? '#153b65' : '#f3f6fa',
    color: activeFilter === filter ? '#ffffff' : '#344b67',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    textAlign: 'center',
    lineHeight: '1.5'
  });

  return (
    <div className="provider-dashboard">

      {/* HEADER */}
      <header className="provider-header">
        <div>
          <h1>Fuel & Fix</h1>
          <p>Service Provider Dashboard</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="provider-content">

        {/* WELCOME */}
        <section className="provider-welcome">
          <h2>Welcome, Service Provider!</h2>
          <p>
            Manage customer fuel delivery and vehicle repair requests.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="provider-count">
          <div>
            <h3>Total Requests</h3>
            <h1>{requests.length}</h1>
          </div>

          <div>
            <h3>Pending Requests</h3>
            <h1>
              {requests.filter(
                (request) => request.status === 'Submitted'
              ).length}
            </h1>
          </div>

          <div>
            <h3>Completed Requests</h3>
            <h1>
              {requests.filter(
                (request) => request.status === 'Completed'
              ).length}
            </h1>
          </div>
        </section>

        {/* FILTERS */}
        <section
          style={{
            background: '#ffffff',
            padding: '30px',
            margin: '35px 0',
            borderRadius: '15px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 15px rgba(20,45,80,0.05)'
          }}
        >
          <h2
            style={{
              margin: '0 0 25px',
              fontSize: '22px',
              color: '#172b4d'
            }}
          >
            Filter Customer Requests
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '18px'
            }}
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={filterButtonStyle(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        {/* SEARCH BAR */}
        <section
          style={{
            background: '#ffffff',
            padding: '25px',
            margin: '25px 0',
            borderRadius: '15px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 15px rgba(20,45,80,0.05)'
          }}
        >
          <h2
            style={{
              margin: '0 0 15px',
              fontSize: '20px',
              color: '#172b4d'
            }}
          >
            Search Customer Requests
          </h2>

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by customer name, request ID, phone or vehicle..."
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '15px 18px',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              fontSize: '15px',
              outline: 'none',
              background: '#f8fafc',
              color: '#172b4d'
            }}
          />

          {searchTerm.trim() && (
            <p style={{ margin: '12px 0 0', color: '#64748b' }}>
              {searchedRequests.length} matching request(s) found.
            </p>
          )}
        </section>

        {/* CUSTOMER REQUESTS */}
        <section className="provider-requests">
          <h2>{activeFilter}</h2>

          {searchedRequests.length === 0 ? (
            <div className="empty-message">
              <h3>No requests found</h3>
              <p>
                {searchTerm.trim()
                  ? 'Try another search term.'
                  : 'Customer requests will appear here.'}
              </p>
            </div>
          ) : (
            searchedRequests.map((request) => (
              <div className="provider-card" key={request.id}>

                <div className="provider-card-header">
                  <div>
                    <h3>{request.service || 'Customer Request'}</h3>
                    <p>Request ID: {request.id}</p>
                  </div>

                  <span
                    className={`provider-status ${getStatusClass(
                      request.status
                    )}`}
                  >
                    {request.status || 'Submitted'}
                  </span>
                </div>

                <div className="provider-request-details">
                  <p>
                    <strong>Date:</strong>{' '}
                    {request.date || 'Not available'}
                  </p>

                  {renderRequestDetails(request)}
                </div>

                <div className="provider-actions">

                  {request.status === 'Submitted' && (
                    <>
                      <button
                        className="accept-btn"
                        onClick={() =>
                          updateStatus(request.id, 'Accepted')
                        }
                      >
                        Accept Request
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          updateStatus(request.id, 'Rejected')
                        }
                      >
                        Reject Request
                      </button>
                    </>
                  )}

                  {request.status === 'Accepted' && (
                    <button
                      className="accept-btn"
                      onClick={() =>
                        updateStatus(request.id, 'In Progress')
                      }
                    >
                      Start Service
                    </button>
                  )}

                  {request.status === 'In Progress' && (
                    <button
                      className="accept-btn"
                      onClick={() =>
                        updateStatus(request.id, 'Completed')
                      }
                    >
                      Mark as Completed
                    </button>
                  )}

                  {request.status === 'Completed' && (
                    <p className="completed-message">
                      Service completed successfully.
                    </p>
                  )}

                  {request.status === 'Rejected' && (
                    <p className="rejected-message">
                      This request was rejected.
                    </p>
                  )}

                  {request.status === 'Cancelled' && (
                    <p>This request was cancelled by the customer.</p>
                  )}

                </div>
              </div>
            ))
          )}
        </section>

      </main>
    </div>
  );
}

export default ProviderDashboard;
