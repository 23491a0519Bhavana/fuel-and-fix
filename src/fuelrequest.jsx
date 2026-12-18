
import { useState } from 'react';
import './FuelRequest.css';

function FuelRequest({ onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    customerName: '',
    vehicleType: 'Bike',
    fuelType: 'Petrol',
    quantity: '',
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
      service: 'Fuel Delivery',
      status: 'Submitted'
    });
  };

  return (
    <div className="fuel-page">
      <div className="fuel-form-card">
        <button className="fuel-back" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <div className="fuel-form-heading">
          <span>⛽</span>
          <h1>Fuel Delivery Request</h1>
          <p>Enter your details to submit a fuel assistance request.</p>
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
            Fuel Type
            <select
              name="fuelType"
              value={formData.fuelType}
              onChange={handleChange}
            >
              <option>Petrol</option>
              <option>Diesel</option>
            </select>
          </label>

          <label>
            Required Quantity (Litres)
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              min="1"
              max="50"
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
              placeholder="Enter contact number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />
          </label>

          <button className="fuel-submit" type="submit">
            Submit Fuel Request →
          </button>
        </form>
      </div>
    </div>
  );
}

export default FuelRequest;
