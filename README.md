# 🚗 QuickFix Pro - Modern Automotive Service Platform

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15.4.6-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
</div>

## 🌟 Overview

QuickFix Pro is a modern, full-stack automotive service management platform built with cutting-edge technologies. It provides a comprehensive solution for vehicle owners, mechanics, and service administrators to manage bookings, track maintenance, and streamline automotive services.

### ✨ Key Features

- 🎨 **Modern Ocean Blue UI** - Beautiful, professional interface with ocean-inspired color palette
- 🔐 **Role-Based Authentication** - Separate admin and user portals with secure authentication
- 🚗 **Vehicle Management** - Complete vehicle tracking and maintenance history
- 🔧 **Mechanic Directory** - Comprehensive mechanic profiles with ratings and specialties
- 📅 **Smart Booking System** - Intuitive booking interface with real-time availability
- 📊 **Analytics Dashboard** - Detailed insights and reporting for administrators
- 🎭 **Smooth Animations** - GSAP and Framer Motion powered animations
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 🌐 **Real-Time Updates** - Live data synchronization across all users

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.4.6 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for utility-first styling
- **Animations**: 
  - Framer Motion for React animations
  - GSAP for advanced timeline animations
- **Icons**: Lucide React for beautiful, consistent icons
- **State Management**: React Query for server state management

### Backend
- **API**: Next.js API Routes with TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: Custom JWT-based authentication
- **Data Validation**: Zod for runtime type checking

### Development Tools
- **Package Manager**: npm
- **Build Tool**: Next.js with Turbopack
- **Linting**: ESLint with Next.js configuration
- **Database Tools**: Prisma Studio for database management

## 🎨 Design System

### Color Palette - Ocean Blue Serenity
```css
Deep Navy: #03045E
Medium Blue: #023E8A  
Ocean Blue: #0077B6
Bright Blue: #0096C7
Light Blue: #00B4D8
Cyan: #48CAE4
Light Cyan: #90E0EF
Pale Blue: #ADE8F4
Very Light: #CAF0F8
```

### UI Components
- **Glass Morphism Effects** - Modern translucent containers
- **Gradient Backgrounds** - Ocean-inspired gradient combinations
- **Smooth Transitions** - Consistent animation timing across components
- **Responsive Grid System** - Mobile-first responsive design

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quickfix-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Create and migrate database
   npx prisma db push
   
   # Seed the database with sample data
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🚀 Usage

### Authentication

#### Demo Credentials
- **Admin Access**: 
  - Email: `admin@quickfix.com`
  - Password: `admin123`
  
- **User Access**:
  - Email: `user@quickfix.com`
  - Password: `user123`

### User Features

#### 🚗 Vehicle Management
- Add and manage multiple vehicles
- Track maintenance history
- Monitor service schedules
- Upload vehicle documents

#### 📅 Booking System
- Browse available mechanics
- Select services and time slots
- Real-time booking confirmation
- Booking status tracking

#### 📊 Personal Dashboard
- Overview of active bookings
- Maintenance reminders
- Service history
- Cost tracking

### Admin Features

#### 👥 User Management
- View all registered users
- Manage user accounts
- Access user booking history
- Generate user reports

#### 🔧 Mechanic Management
- Add/edit mechanic profiles
- Manage specialties and ratings
- Set availability schedules
- Monitor mechanic performance

#### 📈 Analytics & Reporting
- Revenue tracking
- Booking analytics
- Performance metrics
- Custom report generation

## 🏗️ Project Structure

```
quickfix-pro/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── bookings/     # Booking management
│   │   │   ├── mechanics/    # Mechanic operations
│   │   │   ├── users/        # User management
│   │   │   └── vehicles/     # Vehicle operations
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Main dashboard
│   ├── components/            # React components
│   │   ├── AddVehicle.tsx    # Vehicle addition form
│   │   ├── FindMechanic.tsx  # Mechanic search
│   │   ├── Login.tsx         # Authentication
│   │   ├── NewBooking.tsx    # Booking creation
│   │   ├── UserManagement.tsx # Admin user controls
│   │   └── ViewReports.tsx   # Analytics dashboard
│   ├── constants/            # App constants
│   │   └── colors.ts         # Color palette
│   └── types/                # TypeScript definitions
├── prisma/                   # Database schema and migrations
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeding
├── public/                  # Static assets
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## 📊 Database Schema

### Core Entities

#### Users
- Authentication and profile information
- Role-based access control (USER/ADMIN)
- Contact details and preferences

#### Vehicles
- Vehicle specifications and ownership
- Maintenance history tracking
- Service schedule management

#### Mechanics
- Professional profiles and certifications
- Specialties and service offerings
- Ratings and review system

#### Bookings
- Service appointments and scheduling
- Status tracking and updates
- Cost estimation and billing

#### Services
- Service catalog and descriptions
- Pricing and duration information
- Category-based organization

## 🎮 API Endpoints

### Authentication
- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - Session termination

### User Management
- `GET /api/users` - List all users (Admin)
- `POST /api/users` - Create new user
- `PUT /api/users/[id]` - Update user profile
- `DELETE /api/users/[id]` - Delete user (Admin)

### Vehicle Operations
- `GET /api/vehicles` - Get user vehicles
- `POST /api/vehicles` - Add new vehicle
- `PUT /api/vehicles/[id]` - Update vehicle
- `DELETE /api/vehicles/[id]` - Remove vehicle

### Booking System
- `GET /api/bookings` - List bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/[id]` - Update booking status
- `DELETE /api/bookings/[id]` - Cancel booking

### Mechanic Directory
- `GET /api/mechanics` - Browse mechanics
- `POST /api/mechanics` - Add mechanic (Admin)
- `PUT /api/mechanics/[id]` - Update mechanic profile
- `DELETE /api/mechanics/[id]` - Remove mechanic (Admin)

## 🎨 Animation Features

### GSAP Animations
- **Login Page**: Floating car, sparkling effects, form transitions
- **Dashboard**: Staggered card animations, smooth page transitions
- **Interactive Elements**: Hover effects, loading states, micro-interactions

### Framer Motion
- **Page Transitions**: Smooth navigation between components
- **Component Animations**: Enter/exit animations, gesture recognition
- **Layout Animations**: Responsive layout changes with smooth transitions

## 🔧 Development

### Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Database seeding
npm run db:seed

# Prisma Studio (Database GUI)
npx prisma studio
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-secret-key"

# API Configuration
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically on push

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain consistent code formatting
- Write descriptive commit messages
- Test new features thoroughly
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Prisma Team** - For the excellent database toolkit
- **Framer** - For the beautiful animation library
- **GreenSock** - For the powerful GSAP animation engine
- **Lucide** - For the beautiful icon library
- **Tailwind CSS** - For the utility-first CSS framework

## 📞 Support

For support, email support@quickfix.com or join our Slack channel.

## 🗺️ Roadmap

### Upcoming Features
- [ ] Mobile app development (React Native)
- [ ] Real-time chat system
- [ ] Advanced analytics dashboard
- [ ] Payment gateway integration
- [ ] Multi-language support
- [ ] Push notifications
- [ ] API rate limiting
- [ ] Advanced search filters
- [ ] Bulk operations for admins
- [ ] Email notification system

---

<div align="center">
  <p>Made with ❤️ for the automotive service industry</p>
  <p>© 2025 QuickFix Pro. All rights reserved.</p>
</div>
