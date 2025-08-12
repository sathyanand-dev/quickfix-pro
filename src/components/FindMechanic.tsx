import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search,
  MapPin,
  Star,
  Phone,
  ArrowLeft,
  Filter,
  Clock,
  Wrench,
  User,
  Award,
  Calendar,
  MessageCircle
} from 'lucide-react';

interface Mechanic {
  id: string;
  name: string;
  specialties: string;
  experience: number;
  rating: number;
  location: string;
  phone: string;
  availability: string;
  pricePerHour: number;
  verified: boolean;
  services: Array<{ name: string; category: string; basePrice: number }>;
  reviews: Array<{ rating: number }>;
  _count: { bookings: number };
}

interface FindMechanicProps {
  onBack: () => void;
}

export default function FindMechanic({ onBack }: FindMechanicProps) {
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [filteredMechanics, setFilteredMechanics] = useState<Mechanic[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [selectedMechanic, setSelectedMechanic] = useState<Mechanic | null>(null);

  useEffect(() => {
    fetchMechanics();
  }, []);

  useEffect(() => {
    let filtered = mechanics;

    if (searchTerm) {
      filtered = filtered.filter(mechanic =>
        mechanic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mechanic.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mechanic.specialties.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialization) {
      filtered = filtered.filter(mechanic =>
        mechanic.specialties === selectedSpecialization
      );
    }

    setFilteredMechanics(filtered.sort((a, b) => b.rating - a.rating));
  }, [searchTerm, selectedSpecialization, mechanics]);

  const fetchMechanics = async () => {
    try {
      const response = await fetch('/api/mechanics');
      if (response.ok) {
        const data = await response.json();
        setMechanics(data);
        setFilteredMechanics(data);
      }
    } catch (error) {
      console.error('Error fetching mechanics:', error);
    } finally {
      setLoading(false);
    }
  };

  const specializations = [...new Set(mechanics.map(m => m.specialties))];

  const handleBookMechanic = async (mechanicId: string) => {
    try {
      // In a real app, this would navigate to booking with pre-selected mechanic
      alert(`Booking appointment with mechanic ID: ${mechanicId}`);
    } catch (error) {
      console.error('Error booking mechanic:', error);
    }
  };

  if (selectedMechanic) {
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
            onClick={() => setSelectedMechanic(null)}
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
              {selectedMechanic.name}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
              {selectedMechanic.specialties} • {selectedMechanic.experience} years experience
            </p>
          </div>
        </motion.div>

        {/* Mechanic Details */}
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
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '32px', marginBottom: '32px' }}>
              <div style={{
                width: '200px',
                height: '200px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '80px'
              }}>
                👨‍🔧
              </div>
              
              <div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <Star size={20} color="#FFD700" fill="#FFD700" />
                  <span style={{ color: 'white', marginLeft: '8px', fontSize: '18px', fontWeight: '600' }}>
                    {selectedMechanic.rating.toFixed(1)} ({selectedMechanic.reviews.length} reviews)
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <MapPin size={20} color="white" />
                  <span style={{ color: 'white', marginLeft: '8px' }}>{selectedMechanic.location}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <Phone size={20} color="white" />
                  <span style={{ color: 'white', marginLeft: '8px' }}>{selectedMechanic.phone}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <Award size={20} color="white" />
                  <span style={{ color: 'white', marginLeft: '8px' }}>{selectedMechanic.experience} years experience</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <Clock size={20} color={selectedMechanic.availability === 'available' ? '#00ff88' : '#ff4444'} />
                  <span style={{ color: 'white', marginLeft: '8px' }}>
                    {selectedMechanic.availability === 'available' ? 'Available Now' : 'Busy'}
                  </span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ color: 'white', marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                <Wrench size={20} style={{ marginRight: '8px' }} />
                Services Offered
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedMechanic.services.map((service, index) => (
                  <span
                    key={index}
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontSize: '14px'
                    }}
                  >
                    {service.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ color: 'white', marginBottom: '16px' }}>Pricing</h3>
              <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                padding: '16px'
              }}>
                <span style={{ color: 'white', fontSize: '24px', fontWeight: '600' }}>
                  ₹{selectedMechanic.pricePerHour}/hour
                </span>
                <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '8px', fontSize: '14px' }}>
                  Base rate • Additional charges may apply for parts and materials
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleBookMechanic(selectedMechanic.id)}
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Calendar size={20} />
                Book Appointment
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  padding: '16px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <MessageCircle size={20} />
                Contact Mechanic
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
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
            Find Mechanic
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
            Discover qualified mechanics in your area
          </p>
        </div>
      </motion.div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '24px',
            marginBottom: '32px'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '16px', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                <Search size={16} style={{ display: 'inline', marginRight: '8px' }} />
                Search Mechanics
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, location, or specialization"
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
                <Filter size={16} style={{ display: 'inline', marginRight: '8px' }} />
                Specialization
              </label>
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '16px',
                  minWidth: '200px'
                }}
              >
                <option value="" style={{ background: '#333', color: 'white' }}>All Specializations</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec} style={{ background: '#333', color: 'white' }}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('');
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                padding: '12px 20px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Clear
            </motion.button>
          </div>
        </motion.div>

        {/* Results */}
        {loading ? (
          <div style={{ textAlign: 'center', color: 'white', padding: '40px' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{
                width: '40px',
                height: '40px',
                border: '4px solid rgba(255,255,255,0.3)',
                borderTop: '4px solid white',
                borderRadius: '50%',
                margin: '0 auto 20px auto'
              }}
            />
            <p>Finding mechanics...</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '24px' }}>
            {filteredMechanics.map((mechanic, index) => (
              <motion.div
                key={mechanic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedMechanic(mechanic)}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '20px',
                  padding: '24px',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    marginRight: '16px'
                  }}>
                    👨‍🔧
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ color: 'white', margin: 0, fontSize: '20px', fontWeight: '600' }}>
                      {mechanic.name}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.8)', margin: '4px 0 0 0' }}>
                      {mechanic.specialties}
                    </p>
                  </div>
                  <div style={{
                    background: mechanic.availability === 'available' ? 'rgba(0, 255, 136, 0.2)' : 'rgba(255, 68, 68, 0.2)',
                    color: mechanic.availability === 'available' ? '#00ff88' : '#ff4444',
                    padding: '4px 8px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {mechanic.availability === 'available' ? 'Available' : 'Busy'}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                  <Star size={16} color="#FFD700" fill="#FFD700" />
                  <span style={{ color: 'white', marginLeft: '4px', marginRight: '16px' }}>
                    {mechanic.rating.toFixed(1)}
                  </span>
                  <MapPin size={16} color="white" />
                  <span style={{ color: 'rgba(255,255,255,0.8)', marginLeft: '4px' }}>
                    {mechanic.location}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>
                    ₹{mechanic.pricePerHour}/hr
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
                    {mechanic.experience} years exp.
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filteredMechanics.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ color: 'white', marginBottom: '8px' }}>No mechanics found</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>
              Try adjusting your search criteria or filters
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
