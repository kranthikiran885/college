# College Transport Management System (CTMS) 2.0

A modern, comprehensive transportation management platform for college campuses with real-time GPS tracking, AI-powered analytics, safety features, and multi-role management.

## Features

- **Real-Time Tracking**: Live GPS tracking of buses with real-time ETA calculations
- **Multi-Role Management**: Admin, Driver, Student, Parent, Accountant, Mechanic roles
- **AI Analytics**: Intelligent route optimization, predictive maintenance, and behavioral analytics
- **Safety Features**: Emergency SOS, incident reporting, and geofence monitoring
- **Payment Integration**: Razorpay/Stripe integration for seamless payment processing
- **Socket.IO Real-Time Updates**: Live notifications and instant data synchronization
- **Advanced Dashboard**: Comprehensive analytics, charts, and reporting tools
- **Mobile-Friendly**: Fully responsive design for all devices

## Project Structure

\`\`\`
college-transport-system/
├── frontend/
│   ├── app/
│   │   ├── landing/
│   │   ├── billing/
│   │   ├── layout.jsx
│   │   ├── page.jsx
│   │   └── globals.css
│   ├── components/
│   │   ├── auth/
│   │   ├── apps/
│   │   ├── dashboards/
│   │   ├── maps/
│   │   ├── payments/
│   │   ├── notifications/
│   │   └── ui/
│   ├── lib/
│   ├── hooks/
│   └── public/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Vehicle.js
│   │   ├── Trip.js
│   │   ├── Route.js
│   │   ├── Payment.js
│   │   └── EmergencyAlert.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── vehicleController.js
│   │   ├── tripController.js
│   │   ├── paymentController.js
│   │   ├── routeController.js
│   │   ├── emergencyController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── vehicles.js
│   │   ├── trips.js
│   │   ├── payments.js
│   │   ├── routes.js
│   │   ├── emergency.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
└── database/
    └── seed-data.json
\`\`\`

## Installation

### Prerequisites
- Node.js 14+
- MongoDB 4.4+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create `.env` file:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/ctms
JWT_SECRET=your_secret_key_here
PORT=5000
FRONTEND_URL=http://localhost:3000
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
\`\`\`

4. Start the server:
\`\`\`bash
npm run dev
\`\`\`

### Frontend Setup

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Vehicles
- `GET /api/vehicles` - Get all vehicles
- `GET /api/vehicles/:id` - Get vehicle details
- `POST /api/vehicles` - Create new vehicle
- `PUT /api/vehicles/:id/location` - Update vehicle location
- `PUT /api/vehicles/:id/status` - Update vehicle status
- `POST /api/vehicles/:id/maintenance` - Add maintenance record

### Trips
- `GET /api/trips` - Get all trips
- `GET /api/trips/:id` - Get trip details
- `POST /api/trips` - Create new trip
- `PUT /api/trips/:id/start` - Start trip
- `PUT /api/trips/:id/end` - End trip
- `POST /api/trips/:id/board-student` - Board student

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/:id` - Get route details
- `POST /api/routes` - Create route
- `PUT /api/routes/:id` - Update route
- `POST /api/routes/:id/optimize` - Optimize route
- `GET /api/routes/:id/analytics` - Get route analytics

### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments/history` - Get payment history
- `PUT /api/payments/:id/complete` - Complete payment
- `GET /api/payments/:id/invoice` - Generate invoice

### Emergency
- `POST /api/emergency/alert` - Create emergency alert
- `GET /api/emergency/alerts` - Get all alerts
- `PUT /api/emergency/alerts/:id/resolve` - Resolve alert

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/users` - Get all users
- `GET /api/admin/reports/daily` - Get daily report
- `GET /api/admin/reports/monthly` - Get monthly report

## Database Schema

### User
- email, password, role, name, phone, profilePhoto
- children (for parents), vehicles (for drivers)
- darkMode, notifications, biometricEnabled
- activityLogs, lastLogin, createdAt, updatedAt

### Vehicle
- registrationNumber, capacity, model, fuelType, color
- route, driver, status
- gpsLocation, speed, fuel, mileage
- lastServiceDate, nextServiceDate, insuranceExpiry
- maintenanceHistory, documents

### Trip
- vehicle, driver, route
- tripType, scheduledStartTime, actualStartTime
- students (with boarding status), status
- incidents, speedViolations, averageSpeed
- totalDistance, fuelConsumed, performanceScore

### Route
- name, stops, distance, estimatedDuration
- frequency, vehicles, students
- scheduleAM, schedulePM, fare
- optimization (efficiency, delayAverage)

### Payment
- student, amount, currency, paymentMethod
- transactionId, status, invoiceNumber
- month, subscriptionType, route

## User Roles

### Admin
- Full system access
- Create/manage routes, vehicles, drivers
- View analytics and reports
- Manage payments and subscriptions
- System settings

### Driver
- View assigned routes and trips
- Start/end trips
- Board/drop students
- View speed, fuel, mileage
- Report incidents

### Student
- Book transport
- View live tracking
- Digital pass with QR code
- Payment history
- Emergency contact

### Parent
- Track multiple children
- Driver information
- Emergency alerts
- Payment management
- Trip history

### Accountant
- Payment management
- Invoice generation
- Revenue reports
- Subscription management

### Mechanic
- Maintenance scheduling
- Vehicle service history
- Parts inventory
- Service requests

## Socket.IO Events

- `driver_location` - Real-time driver location
- `student_boarding` - Student boarding event
- `emergency_sos` - Emergency alert
- `trip_started` - Trip start event
- `trip_ended` - Trip end event
- `location_update` - Location broadcast
- `student_boarded` - Student boarded broadcast
- `emergency_alert` - Emergency alert broadcast
- `trip_update` - Trip update broadcast

## Deployment

### Vercel Deployment
1. Push code to GitHub
2. Connect GitHub to Vercel
3. Set environment variables
4. Deploy automatically

### MongoDB Atlas
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Add to environment variables

### Razorpay Integration
1. Sign up on Razorpay
2. Get API keys
3. Add to backend environment

## Security Features

- JWT Authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation
- Rate limiting (recommended)
- HTTPS enforcement (production)
- Row-level security on database

## Performance Optimization

- Real-time data with Socket.IO
- Efficient database queries with indexing
- Image optimization
- Lazy loading components
- Caching strategies
- CDN for static assets

## Monitoring & Analytics

- System health dashboard
- Real-time metrics
- User activity logs
- Trip analytics
- Route efficiency tracking
- Revenue reports
- Driver performance scores

## Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For support, email support@ctms.com or open an issue in the repository.

## Roadmap

- Mobile app (iOS & Android)
- Advanced AI predictions
- Blockchain for transparency
- IoT integration for sensors
- Voice-based assistance
- Multi-language support
- Expansion to multiple campuses
