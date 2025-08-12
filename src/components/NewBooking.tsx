import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar,
  Car,
  Wrench,
  Clock,
  DollarSign,
  Save,
  X,
  ArrowLeft
} from 'lucide-react';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
}

interface Mechanic {
  id: string;
  name: string;
  location: string;
  pricePerHour: number;
  rating: number;
}

interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  duration: number;
}

interface NewBookingProps {
  vehicles: Vehicle[];
  mechanics: Mechanic[];
  services: Service[];
  onBack: () => void;
  onRefresh: () => void;
}

export default function NewBooking({ vehicles, mechanics, services, onBack, onRefresh }: NewBookingProps) {
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [selectedMechanic, setSelectedMechanic] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectedMechanicData = mechanics.find(m => m.id === selectedMechanic);
  const selectedServicesData = services.filter(s => selectedServices.includes(s.id));
  const totalCost = selectedServicesData.reduce((sum, service) => sum + service.basePrice, 0);
  const totalDuration = selectedServicesData.reduce((sum, service) => sum + service.duration, 0);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle || !selectedMechanic || selectedServices.length === 0 || !scheduledDate || !scheduledTime) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const scheduledAt = new Date(`${scheduledDate}T${scheduledTime}`).toISOString();
      
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'cme7giwp90000wrxgyf0pn9ko', // Default user for demo
          vehicleId: selectedVehicle,
          mechanicId: selectedMechanic,
          serviceIds: selectedServices,
          scheduledAt,
          notes,
          location: selectedMechanicData?.location || 'TBD'
        })
      });

      if (!response.ok) throw new Error('Failed to create booking');
      
      setSuccess(true);
      setTimeout(() => {
        onRefresh();
        onBack();
      }, 2000);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again.');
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
            ✅
          </motion.div>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Booking Created Successfully!</h2>
          <p style={{ fontSize: '18px', opacity: 0.8 }}>Redirecting to dashboard...</p>
        </div>
      </motion.div>
    );
  }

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
          maxWidth: '1200px',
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
            Create New Booking
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
            Schedule a service appointment
          </p>
        </div>
      </motion.div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '32px' }}>
            
            {/* Vehicle Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '32px'
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
                <Car size={24} style={{ marginRight: '12px' }} />
                Select Vehicle
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {vehicles.map((vehicle) => (
                  <motion.label
                    key={vehicle.id}
                    whileHover={{ scale: 1.02 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      background: selectedVehicle === vehicle.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      border: selectedVehicle === vehicle.id ? '2px solid #4facfe' : '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <input
                      type="radio"
                      name="vehicle"
                      value={vehicle.id}
                      checked={selectedVehicle === vehicle.id}
                      onChange={(e) => setSelectedVehicle(e.target.value)}
                      style={{ marginRight: '12px' }}
                    />
                    <div>
                      <p style={{ color: 'white', fontWeight: '600' }}>
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                        {vehicle.licensePlate}
                      </p>
                    </div>
                  </motion.label>
                ))}
              </div>
            </motion.div>

            {/* Mechanic Selection */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '32px'
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
                <Wrench size={24} style={{ marginRight: '12px' }} />
                Select Mechanic
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {mechanics.map((mechanic) => (
                  <motion.label
                    key={mechanic.id}
                    whileHover={{ scale: 1.02 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      background: selectedMechanic === mechanic.id ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      border: selectedMechanic === mechanic.id ? '2px solid #f093fb' : '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <input
                      type="radio"
                      name="mechanic"
                      value={mechanic.id}
                      checked={selectedMechanic === mechanic.id}
                      onChange={(e) => setSelectedMechanic(e.target.value)}
                      style={{ marginRight: '12px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ color: 'white', fontWeight: '600' }}>{mechanic.name}</p>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                        {mechanic.location} • ⭐ {mechanic.rating}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                        ₹{mechanic.pricePerHour}/hour
                      </p>
                    </div>
                  </motion.label>
                ))}
              </div>
            </motion.div>

            {/* Service Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '32px'
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
                <DollarSign size={24} style={{ marginRight: '12px' }} />
                Select Services
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {services.map((service) => (
                  <motion.label
                    key={service.id}
                    whileHover={{ scale: 1.02 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      background: selectedServices.includes(service.id) ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      border: selectedServices.includes(service.id) ? '2px solid #43e97b' : '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service.id)}
                      onChange={() => handleServiceToggle(service.id)}
                      style={{ marginRight: '12px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <p style={{ color: 'white', fontWeight: '600' }}>{service.name}</p>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                        {service.description}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                        ₹{service.basePrice} • {service.duration} min
                      </p>
                    </div>
                  </motion.label>
                ))}
              </div>
            </motion.div>

            {/* Schedule & Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '32px'
              }}
            >
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
                <Clock size={24} style={{ marginRight: '12px' }} />
                Schedule & Details
              </h3>
              
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px' }}>Date</label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px' }}>Time</label>
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px' }}>Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special instructions or notes..."
                  style={{
                    width: '100%',
                    minHeight: '100px',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px',
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Summary */}
              {selectedServices.length > 0 && (
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '24px'
                }}>
                  <h4 style={{ color: 'white', marginBottom: '12px' }}>Booking Summary</h4>
                  <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '8px' }}>
                    Total Services: {selectedServices.length}
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '8px' }}>
                    Estimated Duration: {totalDuration} minutes
                  </p>
                  <p style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>
                    Total Cost: ₹{totalCost.toFixed(2)}
                  </p>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={loading || !selectedVehicle || !selectedMechanic || selectedServices.length === 0}
                whileHover={{ scale: loading ? 1 : 1.05 }}
                whileTap={{ scale: loading ? 1 : 0.95 }}
                style={{
                  width: '100%',
                  background: loading ? 'rgba(255, 255, 255, 0.2)' : 'linear-gradient(135deg, #48CAE4 0%, #90E0EF 100%)',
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
                  gap: '8px'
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
                {loading ? 'Creating Booking...' : 'Create Booking'}
              </motion.button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
