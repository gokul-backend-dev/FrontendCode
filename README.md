# 🎫 Ticket Management System

A modern, full-featured ticket management system built with React, JavaScript, and Tailwind CSS. Perfect for help desk operations, project management, or customer support scenarios.

## 📺 Demo Video

🎬 **[Watch the Complete Walkthrough & Demo](https://your-loom-video-link-here)**

_See the application in action - authentication, ticket management, user roles, and all features demonstrated step by step._

## ✨ Features

### 🔐 Authentication & Security

- **Multi-method Login**: Email/password and Google OAuth
- **Role-based Access Control**: Admin and User roles with different permissions
- **JWT Token Authentication**: Secure API communication
- **Protected Routes**: Route-level security based on user authentication
- **Auto-logout**: Handles token expiration gracefully

### 📊 Dashboard & Analytics

- **Real-time Statistics**: Total tickets, completion rates, priority breakdown
- **Role-specific Views**: Different metrics for admins vs regular users
- **Visual Charts**: Priority and status distribution using Recharts
- **Quick Actions**: Fast access to create tickets and manage users

### 🎫 Ticket Management

- **Full CRUD Operations**: Create, read, update, delete tickets
- **Smart Assignment**: Assign tickets to specific users
- **Priority Management**: High, Medium, Low priority levels
- **Status Workflow**: Open → In Progress → Completed
- **Permission Control**: Users edit own tickets, admins edit all
- **Rich Descriptions**: Detailed ticket information

### 👥 User Management (Admin Only)

- **User Administration**: Complete user lifecycle management
- **Role Assignment**: Set user permissions and access levels
- **Profile Management**: Update user information and avatars
- **Status Control**: Activate/deactivate user accounts

### 🎨 Modern UI/UX

- **Responsive Design**: Mobile-first, works on all devices
- **Tailwind CSS**: Modern, clean, and professional styling
- **Loading States**: Smooth user experience with loading indicators
- **Toast Notifications**: Real-time feedback for user actions
- **Modal Dialogs**: Intuitive forms and confirmations

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16.0.0 or higher)
- **npm** or **yarn** package manager
- **Backend API** running (see Backend Setup section)

### Frontend Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/gokul-backend-dev/Frontend_Code.git
   cd Frontend_Code
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   # Copy the example environment file
   cp .env.example .env

   # Edit .env with your backend API URL
   VITE_API_URL=https://your-backend-url.com/api
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

### Backend Setup

This frontend connects to a backend API. Make sure your backend is running with these endpoints:

#### Authentication Endpoints:

- `POST /api/users/login` - User login
- `POST /api/users/register` - User registration
- `GET /api/users/getUser` - Get current user info
- `GET /api/auth/google` - Google OAuth initiation
- `GET /api/google/callback` - Google OAuth callback

#### User Management Endpoints:

- `GET /api/users/getAll` - Get all users (admin only)
- `PUT /api/users/updateUser/:id` - Update user profile
- `DELETE /api/users/delete/:id` - Delete user (admin only)

#### Ticket Management Endpoints:

- `GET /api/tickets/getAll` - Get all tickets
- `POST /api/tickets/createTicket` - Create new ticket
- `GET /api/tickets/viewTicket/:id` - Get ticket by ID
- `PUT /api/tickets/update/:id` - Update ticket
- `DELETE /api/tickets/delete/:id` - Delete ticket
- `GET /api/tickets/dashboard` - Get dashboard statistics

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:3000/api

# Google OAuth (Optional)
VITE_GOOGLE_CLIENT_ID=your_google_client_id

# Environment
VITE_ENV=development
```

### Google OAuth Setup

1. **Google Cloud Console**:

   - Create a new project or use existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add your domain to authorized origins

2. **Backend Configuration**:
   - Configure Google OAuth client ID and secret
   - Set callback URL: `https://your-backend-url.com/auth/google/callback`
   - After successful auth, redirect to: `https://your-frontend-url.com/google/callback?token=JWT_TOKEN`

## 📝 Default Credentials

### Test Account

- **Email**: `admin@gmail.com`
- **Password**: `12345`
- **Role**: Administrator

_This account has full access to all features including user management._

## 🛠 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

### Project Structure

```
src/
├── api/                   # API client and configuration
│   └── axiosclient.js     # Axios setup with interceptors
├── components/            # React components
│   ├── Dashboard.jsx      # Main dashboard with statistics
│   ├── Header.jsx         # Navigation header
│   ├── Layout.jsx         # Page layout wrapper
│   ├── LoginForm.jsx      # Authentication form
│   ├── GoogleCallback.jsx # Google OAuth callback handler
│   ├── Profile.jsx        # User profile management
│   ├── TicketManagement.jsx # Ticket CRUD operations
│   └── UserManagement.jsx   # User administration
├── context/               # React Context for state management
│   ├── AuthContext.jsx    # Authentication state
│   └── DataContext.jsx    # Application data state
└── App.jsx               # Main application component
```

## 🔑 User Roles & Permissions

### 👑 Administrator

- **Full Access**: All features and data
- **User Management**: Create, edit, delete users
- **Ticket Management**: View, edit, delete all tickets
- **Dashboard**: Complete system statistics
- **Profile**: Manage own profile

### 👤 Regular User

- **Limited Access**: Own tickets and profile only
- **Ticket Management**: Create tickets, edit own tickets
- **Dashboard**: Personal statistics only
- **Profile**: Manage own profile

## 🎨 UI Components

### Key Design Elements

- **Gradient Backgrounds**: Modern blue-to-teal gradients
- **Card Layouts**: Clean, shadow-based card designs
- **Responsive Grid**: Mobile-first responsive layouts
- **Interactive Elements**: Hover effects and smooth transitions
- **Icon System**: Lucide React icons throughout
- **Color Coding**: Priority and status color indicators

### Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔌 API Integration

### Authentication Flow

1. User logs in via email/password or Google OAuth
2. Backend returns JWT token
3. Token stored in localStorage
4. All API requests include Bearer token
5. Token validated on each request

### Error Handling

- **401 Unauthorized**: Auto-logout and redirect to login
- **403 Forbidden**: Permission denied notifications
- **500+ Server Errors**: User-friendly error messages
- **Network Errors**: Connection issue handling

## 🚢 Deployment

### Production Build

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

### Environment Setup

1. **Update API URL**: Set `VITE_API_URL` to your production backend
2. **Google OAuth**: Configure production OAuth credentials
3. **Deploy**: Upload `dist/` folder to your hosting platform

### Hosting Recommendations

- **Vercel**: Zero-config deployment for React apps
- **Netlify**: Static site hosting with easy setup
- **AWS S3 + CloudFront**: Scalable cloud hosting
- **GitHub Pages**: Free hosting for public repositories

## 🐛 Troubleshooting

### Common Issues

**1. CORS Errors**

```bash
# Make sure your backend includes frontend URL in CORS origins
Access-Control-Allow-Origin: http://localhost:5173
```

**2. Google OAuth Not Working**

- Check Google OAuth callback URL configuration
- Verify backend redirects to `/google/callback?token=JWT_TOKEN`
- Ensure frontend callback route is properly set up

**3. API Connection Issues**

- Verify `VITE_API_URL` in your `.env` file
- Check backend server is running and accessible
- Confirm API endpoints match backend implementation

**4. Token Expiration**

- Application automatically handles expired tokens
- Users redirected to login when token expires
- Clear localStorage if issues persist

### Development Tips

```bash
# Clear localStorage data
localStorage.clear()

# Check current user state in browser console
console.log(localStorage.getItem("token"))

# Monitor API requests in Network tab
# Enable Redux DevTools for state debugging
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Code Style

- **ESLint**: Follow the configured linting rules
- **Prettier**: Format code consistently
- **JavaScript**: Use proper typing throughout
- **Component Structure**: Follow existing patterns

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Gokul** - _Full Stack Developer_

- GitHub: [@gokul-backend-dev](https://github.com/gokul-backend-dev)

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icon set
- **Vite** for the fast build tool
