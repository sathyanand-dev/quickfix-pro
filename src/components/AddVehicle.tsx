import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Car,
  Save,
  ArrowLeft,
  Calendar,
  Hash,
  Palette,
  Gauge
} from 'lucide-react';

interface AddVehicleProps {
  onBack: () => void;
  onRefresh: () => void;
}

export default function AddVehicle({ onBack, onRefresh }: AddVehicleProps) {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    licensePlate: '',
    color: '',
    mileage: 0,
    vin: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'mileage' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.make || !formData.model || !formData.licensePlate) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          userId: 'cme7giwp90000wrxgyf0pn9ko' // Default user for demo
        })
      });

      if (!response.ok) throw new Error('Failed to add vehicle');
      
      setSuccess(true);
      setTimeout(() => {
        onRefresh();
        onBack();
      }, 2000);
    } catch (error) {
      console.error('Error adding vehicle:', error);
      alert('Failed to add vehicle. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center'
        }}
      >
        <div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: 2 }}
            style={{ fontSize: '64px', marginBottom: '24px' }}
          >
            🚗
          </motion.div>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Vehicle Added Successfully!</h2>
          <p style={{ fontSize: '18px', opacity: 0.8 }}>Redirecting to dashboard...</p>
        </div>
      </motion.div>
    );
  }

  const carMakes = [
    'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'BMW', 'Mercedes-Benz', 
    'Audi', 'Volkswagen', 'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Lexus', 'Acura'
  ];

  const colors = [
    'Black', 'White', 'Silver', 'Gray', 'Red', 'Blue', 'Green', 'Brown', 
    'Orange', 'Yellow', 'Purple', 'Gold', 'Maroon', 'Navy'
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
      padding: '32px'
    }}>
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          maxWidth: '800px',
          margin: '0 auto 32px auto'
        }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            borderRadius: '12px',
            padding: '12px',
            marginRight: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ArrowLeft size={20} color="white" />
        </motion.button>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: 'white', margin: 0 }}>
            Add New Vehicle
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
            Register a new vehicle to your account
          </p>
        </div>
      </motion.div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '40px'
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px' }}>
            
            {/* Vehicle Make */}
            <div>
              <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                <Car size={16} style={{ display: 'inline', marginRight: '8px' }} />
                Vehicle Make *
              </label>
              <select
                name="make"
                value={formData.make}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '16px'
                }}
              >
                <option value="" style={{ background: '#333', color: 'white' }}>Select Make</option>
                {carMakes.map(make => (
                  <option key={make} value={make} style={{ background: '#333', color: 'white' }}>
                    {make}
                  </option>
                ))}
              </select>
            </div>

            {/* Vehicle Model */}
            <div>
              <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                Vehicle Model *
              </label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g., Camry, Civic, F-150"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '16px'
                }}
              />
            </div>

            {/* Year and License Plate Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  <Calendar size={16} style={{ display: 'inline', marginRight: '8px' }} />
                  Year *
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  <Hash size={16} style={{ display: 'inline', marginRight: '8px' }} />
                  License Plate *
                </label>
                <input
                  type="text"
                  name="licensePlate"
                  value={formData.licensePlate}
                  onChange={handleChange}
                  placeholder="e.g., ABC-123"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px',
                    textTransform: 'uppercase'
                  }}
                />
              </div>
            </div>

            {/* Color and Mileage Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  <Palette size={16} style={{ display: 'inline', marginRight: '8px' }} />
                  Color
                </label>
                <select
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                >
                  <option value="" style={{ background: '#333', color: 'white' }}>Select Color</option>
                  {colors.map(color => (
                    <option key={color} value={color} style={{ background: '#333', color: 'white' }}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  <Gauge size={16} style={{ display: 'inline', marginRight: '8px' }} />
                  Mileage
                </label>
                <input
                  type="number"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  placeholder="Current mileage"
                  min="0"
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>

            {/* VIN */}
            <div>
              <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                VIN (Vehicle Identification Number)
              </label>
              <input
                type="text"
                name="vin"
                value={formData.vin}
                onChange={handleChange}
                placeholder="17-character VIN (optional)"
                maxLength={17}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '16px',
                  textTransform: 'uppercase'
                }}
              />
            </div>

            {/* Preview Card */}
            {formData.make && formData.model && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <h4 style={{ color: 'white', marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
                  <Car size={18} style={{ marginRight: '8px' }} />
                  Vehicle Preview
                </h4>
                <div style={{ color: 'rgba(255,255,255,0.9)' }}>
                  <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                    {formData.year} {formData.make} {formData.model}
                  </p>
                  {formData.licensePlate && (
                    <p style={{ marginBottom: '4px' }}>License: {formData.licensePlate.toUpperCase()}</p>
                  )}
                  {formData.color && (
                    <p style={{ marginBottom: '4px' }}>Color: {formData.color}</p>
                  )}
                  {formData.mileage > 0 && (
                    <p style={{ marginBottom: '4px' }}>Mileage: {formData.mileage.toLocaleString()} miles</p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              style={{
                width: '100%',
                background: loading ? 'rgba(255, 255, 255, 0.2)' : 'linear-gradient(135deg, #0077B6 0%, #0096C7 100%)',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                color: 'white',
                fontSize: '18px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '16px'
              }}
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%'
                  }}
                />
              ) : (
                <Save size={20} />
              )}
              {loading ? 'Adding Vehicle...' : 'Add Vehicle'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
