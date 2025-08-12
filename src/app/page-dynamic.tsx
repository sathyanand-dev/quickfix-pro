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
  Activity
} from 'lucide-react';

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
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        console.log('Fetching dashboard data...');
        const response = await fetch('/api/dashboard');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Dashboard data received:', data);
        setDashboardData(data);
        setError(null);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setError(error instanceof Error ? error.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        flexDirection: 'column'
      }}>
        <AlertCircle size={64} style={{ marginBottom: '16px', color: '#ff6b6b' }} />
        <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Error Loading Dashboard</h2>
        <p style={{ fontSize: '16px', opacity: 0.8 }}>{error}</p>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      change: '+12%',
      textColor: '#667eea'
    },
    {
      title: 'Vehicles',
      value: dashboardData.stats.vehicles,
      icon: Car,
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      change: '+8%',
      textColor: '#f093fb'
    },
    {
      title: 'Active Bookings',
      value: dashboardData.stats.bookings,
      icon: Calendar,
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      change: '+25%',
      textColor: '#4facfe'
    },
    {
      title: 'Mechanics',
      value: dashboardData.stats.mechanics,
      icon: Wrench,
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      change: '+5%',
      textColor: '#43e97b'
    },
    {
      title: 'Total Revenue',
      value: `{dashboardData.stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      change: '+18%',
      textColor: '#fa709a'
    },
    {
      title: 'Services',
      value: dashboardData.stats.services,
      icon: TrendingUp,
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      change: '+15%',
      textColor: '#a8edea'
    },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            style={{
              fontSize: '48px',
              fontWeight: '800',
              color: 'white',
              marginBottom: '8px',
              background: 'linear-gradient(135deg, #fff 0%, #a8edea 100%)',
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
                          background: booking.status === 'COMPLETED' ? 'rgba(34, 197, 94, 0.2)' :
                                     booking.status === 'IN_PROGRESS' ? 'rgba(251, 191, 36, 0.2)' : 
                                     'rgba(59, 130, 246, 0.2)',
                          padding: '8px',
                          borderRadius: '8px',
                          marginRight: '16px'
                        }}>
                          {booking.status === 'COMPLETED' ? (
                            <CheckCircle size={20} color="#22c55e" />
                          ) : booking.status === 'IN_PROGRESS' ? (
                            <Clock size={20} color="#fbbf24" />
                          ) : (
                            <Calendar size={20} color="#3b82f6" />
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
                          ${booking.totalCost}
                        </p>
                        <p style={{ 
                          color: booking.status === 'COMPLETED' ? '#22c55e' :
                                 booking.status === 'IN_PROGRESS' ? '#fbbf24' : '#3b82f6',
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
                            background: 'rgba(147, 51, 234, 0.2)',
                            padding: '8px',
                            borderRadius: '8px',
                            marginRight: '16px'
                          }}>
                            <Calendar size={20} color="#9333ea" />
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
                            ${booking.totalCost}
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
            <Zap size={24} style={{ color: '#fee140', marginRight: '12px' }} />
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
              { title: 'New Booking', icon: Plus, color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
              { title: 'Add Vehicle', icon: Car, color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
              { title: 'Find Mechanic', icon: Wrench, color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
              { title: 'View Reports', icon: TrendingUp, color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
            ].map((action, index) => (
              <motion.button
                key={action.title}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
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
      </div>
    </div>
  );
}
