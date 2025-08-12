import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Wrench,
  Mail,
  Phone,
  Search,
  Filter,
  Save,
  X,
  UserPlus,
  Star,
  MapPin,
  Clock,
  Award,
  DollarSign
} from 'lucide-react';

interface Mechanic {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialties: string;
  experience: number;
  rating: number;
  verified: boolean;
  location: string;
  pricePerHour: number;
  availability: string;
  _count: {
    bookings: number;
    services: number;
  };
}

interface MechanicManagementProps {
  onBack: () => void;
}

export default function MechanicManagement({ onBack }: MechanicManagementProps) {
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [filteredMechanics, setFilteredMechanics] = useState<Mechanic[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMechanic, setEditingMechanic] = useState<Mechanic | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialties: '',
    experience: 0,
    location: '',
    pricePerHour: 0,
    availability: 'available',
    verified: false
  });

  useEffect(() => {
    fetchMechanics();
  }, []);

  useEffect(() => {
    let filtered = mechanics;

    if (searchTerm) {
      filtered = filtered.filter(mechanic =>
        mechanic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mechanic.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mechanic.specialties.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mechanic.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSpecialty) {
      filtered = filtered.filter(mechanic => 
        mechanic.specialties.toLowerCase().includes(selectedSpecialty.toLowerCase())
      );
    }

    setFilteredMechanics(filtered.sort((a, b) => b.rating - a.rating));
  }, [searchTerm, selectedSpecialty, mechanics]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.specialties || !formData.location) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const url = editingMechanic ? `/api/mechanics/${editingMechanic.id}` : '/api/mechanics';
      const method = editingMechanic ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to save mechanic');
      }
      
      await fetchMechanics();
      resetForm();
      alert(editingMechanic ? 'Mechanic updated successfully!' : 'Mechanic added successfully!');
    } catch (error: any) {
      console.error('Error saving mechanic:', error);
      alert(error.message || 'Failed to save mechanic. Please try again.');
    }
  };

  const handleDelete = async (mechanicId: string) => {
    if (!confirm('Are you sure you want to delete this mechanic? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/mechanics/${mechanicId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete mechanic');
      }
      
      await fetchMechanics();
      alert('Mechanic deleted successfully!');
    } catch (error: any) {
      console.error('Error deleting mechanic:', error);
      alert(error.message || 'Failed to delete mechanic. Please try again.');
    }
  };

  const toggleVerification = async (mechanicId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/mechanics/${mechanicId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verified: !currentStatus })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update verification');
      }
      
      await fetchMechanics();
      alert(`Mechanic ${!currentStatus ? 'verified' : 'unverified'} successfully!`);
    } catch (error: any) {
      console.error('Error updating verification:', error);
      alert(error.message || 'Failed to update verification. Please try again.');
    }
  };

  const handleEdit = (mechanic: Mechanic) => {
    setEditingMechanic(mechanic);
    setFormData({
      name: mechanic.name,
      email: mechanic.email,
      phone: mechanic.phone,
      specialties: mechanic.specialties,
      experience: mechanic.experience,
      location: mechanic.location,
      pricePerHour: mechanic.pricePerHour,
      availability: mechanic.availability,
      verified: mechanic.verified
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      specialties: '',
      experience: 0,
      location: '',
      pricePerHour: 0,
      availability: 'available',
      verified: false
    });
    setEditingMechanic(null);
    setShowAddForm(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked :
               type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  const specialties = [...new Set(mechanics.map(m => m.specialties).filter(Boolean))];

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
          justifyContent: 'space-between',
          maxWidth: '1400px',
          margin: '0 auto 32px auto'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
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
              Mechanic Management
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
              Manage mechanics and their profiles
            </p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddForm(true)}
          style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            border: 'none',
            borderRadius: '12px',
            padding: '12px 20px',
            color: 'white',
            cursor: 'pointer',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <UserPlus size={20} />
          Add New Mechanic
        </motion.button>
      </motion.div>

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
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
                placeholder="Search by name, email, specialty, or location"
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
                Specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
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
                <option value="" style={{ background: '#333', color: 'white' }}>All Specialties</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty} style={{ background: '#333', color: 'white' }}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialty('');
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

        {/* Add/Edit Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              marginBottom: '32px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: '600' }}>
                {editingMechanic ? 'Edit Mechanic' : 'Add New Mechanic'}
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetForm}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px',
                  cursor: 'pointer'
                }}
              >
                <X size={20} color="white" />
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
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
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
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
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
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
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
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
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Experience (years) *
                </label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  min="0"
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
                  Price per Hour (₹) *
                </label>
                <input
                  type="number"
                  name="pricePerHour"
                  value={formData.pricePerHour}
                  onChange={handleChange}
                  min="0"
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
                  Availability *
                </label>
                <select
                  name="availability"
                  value={formData.availability}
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
                  <option value="available" style={{ background: '#333', color: 'white' }}>Available</option>
                  <option value="busy" style={{ background: '#333', color: 'white' }}>Busy</option>
                  <option value="offline" style={{ background: '#333', color: 'white' }}>Offline</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input
                  type="checkbox"
                  name="verified"
                  checked={formData.verified}
                  onChange={handleChange}
                  style={{ width: '20px', height: '20px' }}
                />
                <label style={{ color: 'white', fontWeight: '600' }}>
                  Verified Mechanic
                </label>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
                  Specialties *
                </label>
                <textarea
                  name="specialties"
                  value={formData.specialties}
                  onChange={handleChange}
                  placeholder="e.g., Engine Repair, Brake Service, Oil Change"
                  required
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '16px',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '16px', marginTop: '20px' }}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '16px 32px',
                    color: 'white',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Save size={20} />
                  {editingMechanic ? 'Update Mechanic' : 'Add Mechanic'}
                </motion.button>
                
                <motion.button
                  type="button"
                  onClick={resetForm}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    padding: '16px 32px',
                    color: 'white',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Mechanics List */}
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
            <p>Loading mechanics...</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {filteredMechanics.map((mechanic, index) => (
              <motion.div
                key={mechanic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto', gap: '20px', alignItems: 'center' }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                    position: 'relative'
                  }}>
                    🔧
                    {mechanic.verified && (
                      <div style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        background: '#00ff88',
                        borderRadius: '50%',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Award size={12} color="white" />
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 style={{ color: 'white', margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {mechanic.name}
                      {mechanic.verified && <span style={{ color: '#00ff88', fontSize: '14px' }}>✓ Verified</span>}
                    </h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Mail size={14} color="rgba(255,255,255,0.8)" />
                          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{mechanic.email}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Phone size={14} color="rgba(255,255,255,0.8)" />
                          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{mechanic.phone}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={14} color="rgba(255,255,255,0.8)" />
                          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{mechanic.location}</span>
                        </div>
                      </div>
                      
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Star size={14} color="#FFD700" fill="#FFD700" />
                          <span style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>{mechanic.rating.toFixed(1)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Award size={14} color="rgba(255,255,255,0.8)" />
                          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{mechanic.experience} years</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <DollarSign size={14} color="rgba(255,255,255,0.8)" />
                          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>₹{mechanic.pricePerHour}/hr</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                      <span style={{
                        background: mechanic.availability === 'available' ? 'rgba(0, 255, 136, 0.2)' :
                                   mechanic.availability === 'busy' ? 'rgba(255, 193, 7, 0.2)' :
                                   'rgba(255, 68, 68, 0.2)',
                        color: mechanic.availability === 'available' ? '#00ff88' :
                               mechanic.availability === 'busy' ? '#ffc107' :
                               '#ff4444',
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {mechanic.availability.charAt(0).toUpperCase() + mechanic.availability.slice(1)}
                      </span>
                      
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>
                        {mechanic._count.bookings} bookings • {mechanic._count.services} services
                      </span>
                      
                      <div style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        padding: '4px 8px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: 'rgba(255,255,255,0.8)'
                      }}>
                        {mechanic.specialties}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEdit(mechanic)}
                      style={{
                        background: 'rgba(79, 172, 254, 0.2)',
                        border: '1px solid rgba(79, 172, 254, 0.3)',
                        borderRadius: '8px',
                        padding: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <Edit size={16} color="#4facfe" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleVerification(mechanic.id, mechanic.verified)}
                      style={{
                        background: mechanic.verified ? 'rgba(255, 193, 7, 0.2)' : 'rgba(0, 255, 136, 0.2)',
                        border: `1px solid ${mechanic.verified ? 'rgba(255, 193, 7, 0.3)' : 'rgba(0, 255, 136, 0.3)'}`,
                        borderRadius: '8px',
                        padding: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <Award size={16} color={mechanic.verified ? '#ffc107' : '#00ff88'} />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(mechanic.id)}
                      style={{
                        background: 'rgba(245, 87, 108, 0.2)',
                        border: '1px solid rgba(245, 87, 108, 0.3)',
                        borderRadius: '8px',
                        padding: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 size={16} color="#f5576c" />
                    </motion.button>
                  </div>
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
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔧</div>
            <h3 style={{ color: 'white', marginBottom: '8px' }}>No mechanics found</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>
              Try adjusting your search criteria or add some mechanics
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
