# Caprae - B2B Acquisition Platform

A modern, AI-powered platform connecting business buyers and sellers for successful acquisitions. Built with React, SCSS, and modern web technologies.

## 🚀 Features

### Core Platform Features

- **Dual User Types**: Separate experiences for business buyers and sellers
- **Smart Matching**: AI-powered matching algorithm based on business criteria
- **Document Management**: Secure document upload and AI-powered analysis
- **Communication Hub**: Built-in messaging system for deal discussions
- **Progress Tracking**: Visual progress indicators for acquisition workflows
- **AI Insights**: Automated analysis and recommendations throughout the process

### Key Components

#### 1. Onboarding System
- **User Type Selection**: Choose between buyer or seller role
- **Comprehensive Questionnaires**: Tailored questions for each user type
- **Progress Tracking**: Step-by-step onboarding with progress indicators
- **Data Collection**: Gather essential business information for matching

#### 2. Buyer Profiles (Seller View)
- **Card-Based Layout**: Modern card design for easy browsing
- **Advanced Filtering**: Filter by industry, budget, timeline, and company size
- **Match Scoring**: AI-powered compatibility scoring
- **Detailed Profiles**: Comprehensive buyer information and criteria
- **Accept/Reject Actions**: Simple decision-making interface

#### 3. Acquisition Process
- **6-Step Workflow**: Structured acquisition process
- **AI Document Analysis**: Automated financial document review
- **Communication Tools**: Integrated messaging and file sharing
- **Progress Tracking**: Real-time deal progress monitoring
- **AI Recommendations**: Smart suggestions for deal optimization

#### 4. Navigation & Settings
- **Modern Navigation**: Clean, intuitive navigation with notifications
- **Profile Management**: Comprehensive user profile system
- **Settings Dashboard**: Customizable preferences and privacy controls
- **Notification System**: Real-time updates and alerts

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (#6366f1) - Trust and professionalism
- **Secondary**: Amber (#f59e0b) - Warmth and approachability
- **Success**: Emerald (#10b981) - Positive actions and completion
- **Warning**: Amber (#f59e0b) - Cautions and alerts
- **Error**: Red (#ef4444) - Errors and critical actions

### Typography
- **Font Family**: Inter - Modern, readable, and professional
- **Hierarchy**: Clear typographic scale for optimal readability
- **Responsive**: Adapts to different screen sizes

### Components
- **Cards**: Modern card designs with subtle shadows and hover effects
- **Buttons**: Consistent button styles with clear hierarchy
- **Forms**: Clean, accessible form elements
- **Modals**: Smooth modal interactions for detailed views
- **Navigation**: Sticky navigation with dropdown menus

## 🛠 Technology Stack

- **Frontend**: React 18 with JavaScript
- **Styling**: SCSS with CSS custom properties
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for navigation
- **Build Tool**: Vite for fast development and building
- **Font**: Inter from Google Fonts

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- **Desktop**: Full-featured experience with all capabilities
- **Tablet**: Adapted layouts for medium screens
- **Mobile**: Touch-optimized interface for small screens

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd caprae-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🏗 Project Structure

```
src/
├── components/
│   ├── Onboarding/          # User onboarding flow
│   ├── BuyerProfiles/       # Buyer browsing interface
│   ├── AcquisitionProcess/  # Deal management workflow
│   ├── Navigation/          # Main navigation component
│   ├── Settings/           # User settings and preferences
│   └── Profile/            # User profile management
├── App.jsx                 # Main application component
├── App.scss               # Global styles and design system
└── main.jsx              # Application entry point
```

## 🎯 Key Features Explained

### AI-Powered Document Analysis
- **Financial Statement Review**: Automated analysis of revenue, growth, and profitability
- **Risk Assessment**: Identification of potential deal risks
- **Recommendations**: AI-generated suggestions for deal optimization
- **Key Metrics Extraction**: Automatic extraction of important business metrics

### Smart Matching Algorithm
- **Multi-Criteria Matching**: Industry, budget, timeline, and company size
- **Compatibility Scoring**: Percentage-based match scores
- **Preference Learning**: Platform learns from user interactions
- **Quality Filtering**: Ensures high-quality matches

### Streamlined Acquisition Process
- **6-Step Workflow**: From initial match to deal closure
- **Progress Tracking**: Visual indicators of deal progress
- **Automated Notifications**: Real-time updates on deal status
- **Document Management**: Secure file sharing and analysis

## 🔒 Security & Privacy

- **Data Protection**: Secure handling of sensitive business information
- **Privacy Controls**: User-configurable privacy settings
- **Document Security**: Encrypted document storage and transmission
- **Access Control**: Role-based access to platform features

## 🎨 Customization

The platform uses CSS custom properties for easy theming:

```scss
:root {
  --primary-color: #6366f1;
  --secondary-color: #f59e0b;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --error-color: #ef4444;
  // ... more variables
}
```

## 📈 Performance

- **Fast Loading**: Optimized bundle size and lazy loading
- **Smooth Interactions**: 60fps animations and transitions
- **Efficient Rendering**: React optimization techniques
- **Responsive Images**: Optimized image loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team.

---

**Caprae** - Modernizing business acquisitions through intelligent matching and streamlined workflows.
