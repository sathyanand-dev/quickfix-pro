import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Calendar,
  DollarSign,
  Car,
  Wrench,
  Download,
  Filter,
  Eye,
  PieChart,
  Activity
} from 'lucide-react';

interface ReportData {
  totalBookings: number;
  totalSpent: number;
  totalVehicles: number;
  averageServiceCost: number;
  monthlyBookings: Array<{ month: string; bookings: number; cost: number }>;
  serviceTypes: Array<{ service: string; count: number; cost: number }>;
  vehicleStats: Array<{ vehicle: string; services: number; cost: number }>;
  upcomingMaintenance: Array<{ vehicle: string; service: string; dueDate: string }>;
}

interface ViewReportsProps {
  onBack: () => void;
}

export default function ViewReports({ onBack }: ViewReportsProps) {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedReport, setSelectedReport] = useState('overview');

  useEffect(() => {
    fetchReportData();
  }, [selectedPeriod]);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockData: ReportData = {
        totalBookings: 24,
        totalSpent: 3450,
        totalVehicles: 3,
        averageServiceCost: 143.75,
        monthlyBookings: [
          { month: 'Jan', bookings: 4, cost: 520 },
          { month: 'Feb', bookings: 3, cost: 420 },
          { month: 'Mar', bookings: 5, cost: 680 },
          { month: 'Apr', bookings: 2, cost: 250 },
          { month: 'May', bookings: 6, cost: 890 },
          { month: 'Jun', bookings: 4, cost: 690 }
        ],
        serviceTypes: [
          { service: 'Oil Change', count: 8, cost: 640 },
          { service: 'Brake Service', count: 4, cost: 800 },
          { service: 'Tire Rotation', count: 6, cost: 360 },
          { service: 'Engine Diagnostic', count: 3, cost: 450 },
          { service: 'Battery Replacement', count: 2, cost: 300 },
          { service: 'Transmission Service', count: 1, cost: 900 }
        ],
        vehicleStats: [
          { vehicle: '2020 Toyota Camry', services: 12, cost: 1650 },
          { vehicle: '2018 Honda Civic', services: 8, cost: 1200 },
          { vehicle: '2022 Ford F-150', services: 4, cost: 600 }
        ],
        upcomingMaintenance: [
          { vehicle: '2020 Toyota Camry', service: 'Oil Change', dueDate: '2024-02-15' },
          { vehicle: '2018 Honda Civic', service: 'Brake Inspection', dueDate: '2024-02-20' },
          { vehicle: '2022 Ford F-150', service: 'Tire Rotation', dueDate: '2024-03-01' }
        ]
      };
      
      setReportData(mockData);
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    // In a real app, this would generate and download a PDF/CSV
    alert('Report export functionality would be implemented here');
  };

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
        <div style={{ textAlign: 'center' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            style={{
              width: '60px',
              height: '60px',
              border: '4px solid rgba(255,255,255,0.3)',
              borderTop: '4px solid white',
              borderRadius: '50%',
              margin: '0 auto 20px auto'
            }}
          />
          <p style={{ fontSize: '18px' }}>Generating reports...</p>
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
              Reports & Analytics
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>
              Track your vehicle maintenance and spending
            </p>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={exportReport}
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
          <Download size={20} />
          Export Report
        </motion.button>
      </motion.div>

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '24px',
            marginBottom: '32px',
            display: 'flex',
            gap: '20px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}
        >
          <div>
            <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
              <Calendar size={16} style={{ display: 'inline', marginRight: '8px' }} />
              Time Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontSize: '16px'
              }}
            >
              <option value="3months" style={{ background: '#333', color: 'white' }}>Last 3 Months</option>
              <option value="6months" style={{ background: '#333', color: 'white' }}>Last 6 Months</option>
              <option value="1year" style={{ background: '#333', color: 'white' }}>Last Year</option>
              <option value="all" style={{ background: '#333', color: 'white' }}>All Time</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: '600' }}>
              <Filter size={16} style={{ display: 'inline', marginRight: '8px' }} />
              Report Type
            </label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontSize: '16px'
              }}
            >
              <option value="overview" style={{ background: '#333', color: 'white' }}>Overview</option>
              <option value="financial" style={{ background: '#333', color: 'white' }}>Financial</option>
              <option value="maintenance" style={{ background: '#333', color: 'white' }}>Maintenance</option>
              <option value="vehicles" style={{ background: '#333', color: 'white' }}>By Vehicle</option>
            </select>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          {[
            { 
              icon: BarChart3, 
              title: 'Total Bookings', 
              value: reportData?.totalBookings?.toString() || '0',
              color: '#f093fb',
              change: '+12%'
            },
            { 
              icon: DollarSign, 
              title: 'Total Spent', 
              value: `₹${reportData?.totalSpent?.toLocaleString() || '0'}`,
              color: '#f5576c',
              change: '+8%'
            },
            { 
              icon: Car, 
              title: 'Vehicles', 
              value: reportData?.totalVehicles?.toString() || '0',
              color: '#4facfe',
              change: '0%'
            },
            { 
              icon: Wrench, 
              title: 'Avg Service Cost', 
              value: `₹${reportData?.averageServiceCost?.toFixed(2) || '0'}`,
              color: '#00f2fe',
              change: '-5%'
            }
          ].map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '24px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: `linear-gradient(135deg, ${metric.color} 0%, ${metric.color}88 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <metric.icon size={24} color="white" />
                </div>
                <div style={{
                  background: metric.change.startsWith('+') ? 'rgba(0, 255, 136, 0.2)' : 
                             metric.change === '0%' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 68, 68, 0.2)',
                  color: metric.change.startsWith('+') ? '#00ff88' : 
                         metric.change === '0%' ? 'white' : '#ff4444',
                  padding: '4px 8px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {metric.change}
                </div>
              </div>
              <h3 style={{ color: 'white', fontSize: '32px', fontWeight: '700', margin: '0 0 8px 0' }}>
                {metric.value}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: '14px' }}>
                {metric.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px', marginBottom: '32px' }}>
          {/* Monthly Trend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3 style={{ color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
              <TrendingUp size={20} style={{ marginRight: '8px' }} />
              Monthly Bookings & Spending
            </h3>
            
            <div style={{ position: 'relative', height: '250px' }}>
              {/* Simple bar chart representation */}
              <div style={{ display: 'flex', alignItems: 'end', height: '200px', gap: '12px' }}>
                {reportData?.monthlyBookings.map((month, index) => {
                  const maxCost = Math.max(...reportData.monthlyBookings.map(m => m.cost));
                  const height = (month.cost / maxCost) * 180;
                  return (
                    <div key={month.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ color: 'white', fontSize: '12px', fontWeight: '600' }}>
                          ₹{month.cost}
                        </span>
                        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '10px' }}>
                          {month.bookings} bookings
                        </span>
                      </div>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}px` }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        style={{
                          width: '100%',
                          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                          borderRadius: '8px 8px 0 0',
                          marginBottom: '8px'
                        }}
                      />
                      <span style={{ color: 'white', fontSize: '12px', fontWeight: '600' }}>
                        {month.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Service Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3 style={{ color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
              <PieChart size={20} style={{ marginRight: '8px' }} />
              Service Types
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {reportData?.serviceTypes.slice(0, 5).map((service, index) => {
                const total = reportData.serviceTypes.reduce((sum, s) => sum + s.count, 0);
                const percentage = (service.count / total) * 100;
                const colors = ['#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b'];
                return (
                  <div key={service.service} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: colors[index % colors.length]
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>
                          {service.service}
                        </span>
                        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '4px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: '2px',
                        overflow: 'hidden'
                      }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ delay: index * 0.1, duration: 0.6 }}
                          style={{
                            height: '100%',
                            background: colors[index % colors.length],
                            borderRadius: '2px'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Vehicle Stats and Upcoming Maintenance */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Vehicle Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3 style={{ color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
              <Car size={20} style={{ marginRight: '8px' }} />
              Vehicle Performance
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {reportData?.vehicleStats.map((vehicle, index) => (
                <div key={vehicle.vehicle} style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '16px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h4 style={{ color: 'white', margin: 0, fontSize: '16px', fontWeight: '600' }}>
                      {vehicle.vehicle}
                    </h4>
                    <span style={{ color: '#f093fb', fontWeight: '600' }}>
                      ₹{vehicle.cost}
                    </span>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: '14px' }}>
                    {vehicle.services} services completed
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Maintenance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '32px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}
          >
            <h3 style={{ color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center' }}>
              <Activity size={20} style={{ marginRight: '8px' }} />
              Upcoming Maintenance
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {reportData?.upcomingMaintenance.map((maintenance, index) => {
                const dueDate = new Date(maintenance.dueDate);
                const today = new Date();
                const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                
                return (
                  <div key={index} style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    padding: '16px',
                    border: daysUntilDue <= 7 ? '1px solid #ff4444' : '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h4 style={{ color: 'white', margin: 0, fontSize: '16px', fontWeight: '600' }}>
                        {maintenance.service}
                      </h4>
                      <span style={{ 
                        color: daysUntilDue <= 7 ? '#ff4444' : '#f093fb', 
                        fontWeight: '600',
                        fontSize: '12px'
                      }}>
                        {daysUntilDue <= 0 ? 'OVERDUE' : `${daysUntilDue} days`}
                      </span>
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: '14px' }}>
                      {maintenance.vehicle}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.6)', margin: '4px 0 0 0', fontSize: '12px' }}>
                      Due: {dueDate.toLocaleDateString()}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
