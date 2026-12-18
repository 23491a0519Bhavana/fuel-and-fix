
import { useState } from 'react';
import './RepairRequest.css';

function RepairRequest({ onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    customerName: '',
    vehicleType: 'Bike',
    problemType: 'Flat Tyre',
    description: '',
    location: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      id: Date.now(),
      service: 'Vehicle Repair',
      status: 'Submitted'
    });
  };

  return (
    <div className="repair-page">
      <div className="repair-form-card">

        <button className="repair-back" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <div className="repair-form-heading">
          <span>🔧</span>
          <h1>Vehicle Repair Request</h1>
          <p>Tell us about your vehicle problem.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Customer Name
            <input
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Vehicle Type
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
            >
              <option>Bike</option>
              <option>Car</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Problem Type
            <select
              name="problemType"
              value={formData.problemType}
              onChange={handleChange}
            >
              <option>Flat Tyre</option>
              <option>Engine Issue</option>
              <option>Battery Issue</option>
              <option>Starting Problem</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Describe Your Problem
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain the vehicle problem..."
              required
            />
          </label>

          <label>
            Current Location
            <textarea
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your area or address"
              required
            />
          </label>

          <label>
            Contact Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </label>

          <button className="repair-submit" type="submit">
            Submit Repair Request →
          </button>
        </form>
      </div>
    </div>
  );
}

export default RepairRequest;
