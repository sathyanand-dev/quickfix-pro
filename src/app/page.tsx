'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, 
  Calendar, 
  Users, 
  Wrench, 
  DollarSign, 
  Clock,
  TrendingUp,
  MapPin,
  Phone,
  CheckCircle,
  AlertCircle,
  Plus,
  Zap,
  Star,
  Activity,
  ArrowLeft,
  Search,
  Filter,
  Save,
  X,
  LogOut,
  LogIn,
  UserCog,
  Settings
} from 'lucide-react';
import NewBooking from '@/components/NewBooking';
import AddVehicle from '@/components/AddVehicle';
import FindMechanic from '@/components/FindMechanic';
import ViewReports from '@/components/ViewReports';
import Login from '@/components/Login';
import UserManagement from '@/components/UserManagement';
import MechanicManagement from '@/components/MechanicManagement';

// Types
interface DashboardStats {
  users: number;
  vehicles: number;
  bookings: number;
  mechanics: number;
  services: number;
  revenue: number;
}

interface Booking {
  id: string;
  scheduledAt: string;
  status: string;
  totalCost: number;
  user: { name: string };
  mechanic: { name: string };
  vehicle: { make: string; model: string; year: number };
}

interface DashboardData {
  stats: DashboardStats;
  recentBookings: Booking[];
  upcomingBookings: Booking[];
}

interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  color: string;
  mileage: number;
  user: { name: string; email: string };
}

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
  services: { name: string; category: string; basePrice: number }[];
}

interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  basePrice: number;
  duration: number;
  mechanic: { name: string; location: string; rating: number };
}

// Page types
type PageType = 'dashboard' | 'new-booking' | 'add-vehicle' | 'find-mechanic' | 'view-reports' | 'user-management' | 'mechanic-management';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100
    }
  }
};

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [mechanics, setMechanics] = useState<Mechanic[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; role: string; name: string } | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [dashboardRes, vehiclesRes, mechanicsRes, servicesRes] = await Promise.all([
        fetch('/api/dashboard'),
        fetch('/api/vehicles'),
        fetch('/api/mechanics'),
        fetch('/api/services')
      ]);

      if (!dashboardRes.ok || !vehiclesRes.ok || !mechanicsRes.ok || !servicesRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [dashboardData, vehiclesData, mechanicsData, servicesData] = await Promise.all([
        dashboardRes.json(),
        vehiclesRes.json(),
        mechanicsRes.json(),
        servicesRes.json()
      ]);

      setDashboardData(dashboardData);
      setVehicles(vehiclesData);
      setMechanics(mechanicsData);
      setServices(servicesData);
      setError(null);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to fetch application data');
    } finally {
      setLoading(false);
    }
  };

  const navigateToPage = (page: PageType) => {
    setCurrentPage(page);
  };

  const navigateBack = () => {
    setCurrentPage('dashboard');
  };

  // Authentication functions
  const handleLogin = (userData: { email: string; role: string; name: string }) => {
    setUser(userData);
    setIsAuthenticated(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setCurrentPage('dashboard');
  };

  // Show login if not authenticated
  if (showLogin || !isAuthenticated) {
    return <Login 
      onBack={() => setShowLogin(false)} 
      onLogin={handleLogin}
    />;
  }

  // Page routing logic
  if (currentPage === 'new-booking') {
    return <NewBooking 
      onBack={navigateBack} 
      onRefresh={fetchAllData} 
      vehicles={vehicles}
      mechanics={mechanics}
      services={services}
    />;
  }

  if (currentPage === 'add-vehicle') {
    return <AddVehicle onBack={navigateBack} onRefresh={fetchAllData} />;
  }

  if (currentPage === 'find-mechanic') {
    return <FindMechanic onBack={navigateBack} />;
  }

  if (currentPage === 'view-reports') {
    return <ViewReports onBack={navigateBack} />;
  }

  if (currentPage === 'user-management') {
    return <UserManagement onBack={navigateBack} />;
  }

  if (currentPage === 'mechanic-management') {
    return <MechanicManagement onBack={navigateBack} />;
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          style={{
            width: '80px',
            height: '80px',
            border: '4px solid rgba(255,255,255,0.3)',
            borderTop: '4px solid white',
            borderRadius: '50%'
          }}
        />
        <p style={{ marginLeft: '20px', fontSize: '18px' }}>Loading QuickFix Dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        flexDirection: 'column'
      }}>
        <AlertCircle size={64} style={{ marginBottom: '16px', color: '#0096C7' }} />
        <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Error Loading Dashboard</h2>
        <p style={{ fontSize: '16px', opacity: 0.8 }}>{error}</p>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <h2>No dashboard data available</h2>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: dashboardData.stats.users,
      icon: Users,
      color: 'linear-gradient(135deg, #03045E 0%, #023E8A 100%)',
      change: '+12%',
      textColor: '#023E8A'
    },
    {
      title: 'Vehicles',
      value: dashboardData.stats.vehicles,
      icon: Car,
      color: 'linear-gradient(135deg, #0077B6 0%, #0096C7 100%)',
      change: '+8%',
      textColor: '#0077B6'
    },
    {
      title: 'Active Bookings',
      value: dashboardData.stats.bookings,
      icon: Calendar,
      color: 'linear-gradient(135deg, #00B4D8 0%, #48CAE4 100%)',
      change: '+25%',
      textColor: '#00B4D8'
    },
    {
      title: 'Mechanics',
      value: dashboardData.stats.mechanics,
      icon: Wrench,
      color: 'linear-gradient(135deg, #48CAE4 0%, #90E0EF 100%)',
      change: '+5%',
      textColor: '#48CAE4'
    },
    {
      title: 'Total Revenue',
      value: `${dashboardData.stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'linear-gradient(135deg, #90E0EF 0%, #ADE8F4 100%)',
      change: '+18%',
      textColor: '#90E0EF'
    },
    {
      title: 'Services',
      value: dashboardData.stats.services,
      icon: TrendingUp,
      color: 'linear-gradient(135deg, #ADE8F4 0%, #CAF0F8 100%)',
      change: '+15%',
      textColor: '#ADE8F4'
    },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #03045E 0%, #0077B6 100%)',
      padding: '0',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      {/* Modern Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '24px 32px'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <motion.h1
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              style={{
                fontSize: '48px',
                fontWeight: '800',
                color: 'white',
                marginBottom: '8px',
                background: 'linear-gradient(135deg, #CAF0F8 0%, #90E0EF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              🚗 QuickFix Pro
            </motion.h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px' }}>
              Professional Automotive Service Management System
            </p>
          </div>
          
          {/* User Info & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'white', fontSize: '16px', fontWeight: '600', margin: '0' }}>
                {user?.name}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0' }}>
                {user?.role === 'ADMIN' ? '🛡️ Administrator' : '👤 User'} • {user?.email}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: '600'
              }}
            >
              <LogOut size={18} />
              Logout
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
        {/* Dynamic Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
            marginBottom: '40px'
          }}
        >
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '20px',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
            >
              {/* Animated Background */}
              <motion.div
                animate={{
                  background: [
                    'rgba(255,255,255,0.1)',
                    'rgba(255,255,255,0.2)',
                    'rgba(255,255,255,0.1)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: '20px'
                }}
              />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                      {stat.title}
                    </p>
                    <motion.p
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                      style={{ 
                        fontSize: '36px', 
                        fontWeight: '700', 
                        color: 'white',
                        lineHeight: '1'
                      }}
                    >
                      {stat.value}
                    </motion.p>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      background: stat.color,
                      padding: '12px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <stat.icon size={24} color="white" />
                  </motion.div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <TrendingUp size={16} style={{ color: '#4ade80', marginRight: '4px' }} />
                  <span style={{ color: '#4ade80', fontSize: '14px', fontWeight: '600' }}>
                    {stat.change}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', marginLeft: '8px' }}>
                    vs last month
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
            gap: '32px',
            marginBottom: '40px'
          }}
        >
          {/* Recent Bookings */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '32px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
              <Activity size={24} style={{ color: '#4facfe', marginRight: '12px' }} />
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white', margin: 0 }}>
                Recent Bookings
              </h2>
            </div>
            
            <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <AnimatePresence>
                {dashboardData.recentBookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{
                          background: booking.status === 'COMPLETED' ? 'rgba(72, 202, 228, 0.2)' :
                                     booking.status === 'IN_PROGRESS' ? 'rgba(144, 224, 239, 0.2)' : 
                                     'rgba(173, 232, 244, 0.2)',
                          padding: '8px',
                          borderRadius: '8px',
                          marginRight: '16px'
                        }}>
                          {booking.status === 'COMPLETED' ? (
                            <CheckCircle size={20} color="#48CAE4" />
                          ) : booking.status === 'IN_PROGRESS' ? (
                            <Clock size={20} color="#90E0EF" />
                          ) : (
                            <Calendar size={20} color="#ADE8F4" />
                          )}
                        </div>
                        <div>
                          <p style={{ color: 'white', fontWeight: '600', marginBottom: '4px' }}>
                            {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
                          </p>
                          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                            Customer: {booking.user.name}
                          </p>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ color: 'white', fontWeight: '700', fontSize: '18px' }}>
                          ₹{booking.totalCost}
                        </p>
                        <p style={{ 
                          color: booking.status === 'COMPLETED' ? '#48CAE4' :
                                 booking.status === 'IN_PROGRESS' ? '#90E0EF' : '#ADE8F4',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          {booking.status.replace('_', ' ')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Upcoming Bookings */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '32px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
              <Clock size={24} style={{ color: '#f093fb', marginRight: '12px' }} />
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white', margin: 0 }}>
                Upcoming Bookings
              </h2>
            </div>
            
            <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {dashboardData.upcomingBookings.length > 0 ? (
                <AnimatePresence>
                  {dashboardData.upcomingBookings.map((booking, index) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            background: 'rgba(0, 150, 199, 0.2)',
                            padding: '8px',
                            borderRadius: '8px',
                            marginRight: '16px'
                          }}>
                            <Calendar size={20} color="#0096C7" />
                          </div>
                          <div>
                            <p style={{ color: 'white', fontWeight: '600', marginBottom: '4px' }}>
                              {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                              Mechanic: {booking.mechanic.name}
                            </p>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ color: 'white', fontWeight: '600' }}>
                            {new Date(booking.scheduledAt).toLocaleDateString()}
                          </p>
                          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                            ₹{booking.totalCost}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: 'rgba(255,255,255,0.6)'
                  }}
                >
                  <Calendar size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                  <p style={{ fontSize: '18px' }}>No upcoming bookings</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '32px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
            <Zap size={24} style={{ color: '#90E0EF', marginRight: '12px' }} />
            <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white', margin: 0 }}>
              Quick Actions
            </h2>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            {[
              { title: 'New Booking', icon: Plus, color: 'linear-gradient(135deg, #03045E 0%, #023E8A 100%)', page: 'new-booking' as PageType },
              { title: 'Add Vehicle', icon: Car, color: 'linear-gradient(135deg, #0077B6 0%, #0096C7 100%)', page: 'add-vehicle' as PageType },
              { title: 'Find Mechanic', icon: Wrench, color: 'linear-gradient(135deg, #00B4D8 0%, #48CAE4 100%)', page: 'find-mechanic' as PageType },
              { title: 'View Reports', icon: TrendingUp, color: 'linear-gradient(135deg, #48CAE4 0%, #90E0EF 100%)', page: 'view-reports' as PageType },
            ].map((action, index) => (
              <motion.button
                key={action.title}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                onClick={() => navigateToPage(action.page)}
                style={{
                  background: action.color,
                  border: 'none',
                  borderRadius: '16px',
                  padding: '20px',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
              >
                <action.icon size={24} />
                {action.title}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Admin Management Section */}
        {/* Admin Management - Only show for admins */}
        {user?.role === 'ADMIN' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '20px',
              padding: '32px',
              marginBottom: '40px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
              <Settings size={24} style={{ color: '#90E0EF', marginRight: '12px' }} />
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white', margin: 0 }}>
                Admin Management
              </h2>
              <span style={{
                background: 'linear-gradient(135deg, #023E8A 0%, #0077B6 100%)',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600',
                marginLeft: '12px'
              }}>
                ADMIN ONLY
              </span>
            </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px'
          }}>
            {[
              { title: 'Manage Users', icon: Users, color: 'linear-gradient(135deg, #03045E 0%, #023E8A 100%)', page: 'user-management' as PageType },
              { title: 'Manage Mechanics', icon: Wrench, color: 'linear-gradient(135deg, #0077B6 0%, #0096C7 100%)', page: 'mechanic-management' as PageType },
            ].map((action, index) => (
              <motion.button
                key={action.title}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 + index * 0.1 }}
                onClick={() => navigateToPage(action.page)}
                style={{
                  background: action.color,
                  border: 'none',
                  borderRadius: '16px',
                  padding: '20px',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
              >
                <action.icon size={24} />
                {action.title}
              </motion.button>
            ))}
          </div>
        </motion.div>
        )}
      </div>
    </div>
  );
}
