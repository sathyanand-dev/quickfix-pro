'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { 
  Car, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  User, 
  Shield, 
  ArrowRight,
  Zap,
  Sparkles,
  Settings
} from 'lucide-react';

interface LoginProps {
  onBack: () => void;
  onLogin: (userData: { email: string; role: string; name: string }) => void;
}

export default function Login({ onBack, onLogin }: LoginProps) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sparkleData, setSparkleData] = useState<Array<{ left: number; size: number }>>([]);

  // GSAP Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<HTMLDivElement[]>([]);

  // Generate sparkle data only on client side
  useEffect(() => {
    const sparkles = Array.from({ length: 15 }, () => ({
      left: Math.random() * 100,
      size: 12 + Math.random() * 20
    }));
    setSparkleData(sparkles);
  }, []);

  // Ensure form is always visible
  useEffect(() => {
    if (formRef.current) {
      gsap.set(formRef.current, {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        rotation: 0,
        display: 'block',
        visibility: 'visible'
      });
    }
  }, []);

  useEffect(() => {
    // Only run animations after sparkleData is ready
    if (sparkleData.length === 0) return;

    let animations: gsap.core.Tween[] = [];
    
    // Animate background
    if (backgroundRef.current) {
      const bgAnim = gsap.to(backgroundRef.current, {
        backgroundPosition: '200% 0%',
        duration: 20,
        repeat: -1,
        ease: 'none'
      });
      animations.push(bgAnim);
    }

    // Animate car floating
    if (carRef.current) {
      const carFloatAnim = gsap.to(carRef.current, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });
      
      const carRotateAnim = gsap.to(carRef.current, {
        rotation: 5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });
      
      animations.push(carFloatAnim, carRotateAnim);
    }

    // Animate sparkles
    sparklesRef.current.forEach((sparkle, index) => {
      if (sparkle) {
        const sparkleAnim = gsap.to(sparkle, {
          y: -100,
          opacity: 0,
          duration: 2 + Math.random() * 3,
          delay: index * 0.3,
          repeat: -1,
          ease: 'power2.out'
        });
        animations.push(sparkleAnim);
      }
    });

    // Ensure form is visible and stable
    if (formRef.current) {
      gsap.set(formRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        x: 0,
        rotation: 0
      });
    }

    return () => {
      animations.forEach(anim => anim.kill());
    };
  }, [sparkleData]);

  // Toggle login type animation
  useEffect(() => {
    if (formRef.current) {
      gsap.to(formRef.current, {
        scale: 1.02,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(formRef.current, { scale: 1 });
        }
      });
    }
  }, [isAdmin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Animate form during loading
    if (formRef.current) {
      gsap.to(formRef.current, {
        scale: 0.98,
        duration: 0.2,
        ease: 'power2.inOut'
      });
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock authentication
      if (isAdmin && email === 'admin@quickfix.com' && password === 'admin123') {
        // Success animation
        if (formRef.current) {
          gsap.to(formRef.current, {
            scale: 1.05,
            duration: 0.3,
            ease: 'back.out(1.7)',
            onComplete: () => {
              onLogin({ email, role: 'ADMIN', name: 'Admin User' });
            }
          });
        }
      } else if (!isAdmin && email === 'user@quickfix.com' && password === 'user123') {
        // Success animation
        if (formRef.current) {
          gsap.to(formRef.current, {
            scale: 1.05,
            duration: 0.3,
            ease: 'back.out(1.7)',
            onComplete: () => {
              onLogin({ email, role: 'USER', name: 'Regular User' });
            }
          });
        }
      } else {
        // Error animation
        if (formRef.current) {
          gsap.fromTo(formRef.current, 
            { x: 0 },
            {
              x: 10,
              duration: 0.1,
              repeat: 3,
              yoyo: true,
              ease: 'power2.inOut',
              onComplete: () => {
                gsap.set(formRef.current, { x: 0 });
              }
            }
          );
        }
        setError('Invalid credentials. Try admin@quickfix.com/admin123 or user@quickfix.com/user123');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
      if (formRef.current) {
        gsap.to(formRef.current, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.inOut'
        });
      }
    }
  };

  const addSparkle = (ref: HTMLDivElement | null) => {
    if (ref && !sparklesRef.current.includes(ref)) {
      sparklesRef.current.push(ref);
    }
  };

  return (
    <div 
      ref={containerRef}
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, system-ui, sans-serif'
      }}
    >
      {/* Animated Background */}
      <div
        ref={backgroundRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, #03045E 0%, #023E8A 25%, #0077B6 50%, #0096C7 75%, #00B4D8 100%)',
          backgroundSize: '400% 400%',
          zIndex: -2
        }}
      />

      {/* Floating Sparkles */}
      {sparkleData.map((sparkle, index) => (
        <div
          key={index}
          ref={addSparkle}
          style={{
            position: 'absolute',
            left: `${sparkle.left}%`,
            top: '100%',
            color: 'rgba(255,255,255,0.6)',
            fontSize: `${sparkle.size}px`,
            zIndex: -1
          }}
        >
          ✨
        </div>
      ))}

      {/* Floating Car */}
      <div
        ref={carRef}
        style={{
          position: 'absolute',
          top: '15%',
          right: '10%',
          fontSize: '290px',
          opacity: 0.3,
          zIndex: -1
        }}
      >
        🚗
      </div>

      {/* Login Container */}
      <motion.div
        ref={formRef}
        initial={{ opacity: 1, scale: 1, y: 0 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, #023E8A 0%, #0077B6 100%)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '24px',
          padding: '48px',
          maxWidth: '450px',
          width: '90%',
          position: 'relative',
          boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
          opacity: 1,
          transform: 'none'
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          {/* <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              fontSize: '48px',
              marginBottom: '16px'
            }}
          >
            🚗
          </motion.div> */}
          <h1 style={{
            fontSize: '32px',
            fontWeight: '800',
            color: 'white',
            marginBottom: '8px',
            background: 'linear-gradient(135deg, #CAF0F8 0%, #90E0EF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            QuickFix Login
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>
            Welcome back to your automotive hub
          </p>
        </div>

        {/* Login Type Toggle */}
        <div style={{
          display: 'flex',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          padding: '4px',
          marginBottom: '32px'
        }}>
          <button
            onClick={() => setIsAdmin(false)}
            style={{
              flex: 1,
              padding: '12px 20px',
              border: 'none',
              borderRadius: '12px',
              background: !isAdmin ? 'linear-gradient(135deg, #0096C7 0%, #00B4D8 100%)' : 'transparent',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <User size={20} />
            User Login
          </button>
          <button
            onClick={() => setIsAdmin(true)}
            style={{
              flex: 1,
              padding: '12px 20px',
              border: 'none',
              borderRadius: '12px',
              background: isAdmin ? 'linear-gradient(135deg, #023E8A 0%, #0077B6 100%)' : 'transparent',
              color: 'white',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Shield size={20} />
            Admin Login
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          {/* Email Field */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '8px'
            }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(255,255,255,0.6)'
              }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isAdmin ? "admin@quickfix.com" : "user@quickfix.com"}
                required
                style={{
                  width: '100%',
                  padding: '16px 16px 16px 48px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                }}
                onBlur={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              />
            </div>
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'block',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '8px'
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'rgba(255,255,255,0.6)'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isAdmin ? "admin123" : "user123"}
                required
                style={{
                  width: '100%',
                  padding: '16px 48px 16px 48px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                }}
                onBlur={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.6)',
                  cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  background: 'rgba(72, 202, 228, 0.2)',
                  border: '1px solid rgba(72, 202, 228, 0.3)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: '#0096C7',
                  fontSize: '14px',
                  marginBottom: '24px',
                  textAlign: 'center'
                }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Button */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: '100%',
              padding: '16px',
              background: isAdmin 
                ? 'linear-gradient(135deg, #023E8A 0%, #0077B6 100%)'
                : 'linear-gradient(135deg, #0096C7 0%, #00B4D8 100%)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              opacity: loading ? 0.7 : 1,
              transition: 'all 0.3s ease'
            }}
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%'
                  }}
                />
                Signing In...
              </>
            ) : (
              <>
                {isAdmin ? <Shield size={20} /> : <User size={20} />}
                Sign In as {isAdmin ? 'Admin' : 'User'}
                <ArrowRight size={20} />
              </>
            )}
          </motion.button>
        </form>

        {/* Demo Credentials */}
        <div style={{
          marginTop: '24px',
          padding: '16px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', marginBottom: '8px' }}>
            Demo Credentials:
          </p>
          <p style={{ color: 'white', fontSize: '14px', margin: '4px 0' }}>
            👤 User: user@quickfix.com / user123
          </p>
          <p style={{ color: 'white', fontSize: '14px', margin: '4px 0' }}>
            🛡️ Admin: admin@quickfix.com / admin123
          </p>
        </div>

        {/* Back Button */}
        {/* <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            padding: '8px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          ✕
        </motion.button> */}
      </motion.div>
    </div>
  );
}
