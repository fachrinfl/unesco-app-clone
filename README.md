# UNESCO World Heritage Sites App

A React Native mobile application that allows users to explore UNESCO World Heritage Sites, mark places they've visited, and manage their travel bucket list.

## Features

### **Dashboard Tab**

- **Real-time Places List**: Browse all UNESCO World Heritage Sites with real-time data from Firebase
- **Image Gallery**: View beautiful 3-column image grids for each place
- **Search Functionality**: Search places by name and description
- **Country Filtering**: Filter places by multiple countries
- **Pagination**: Infinite scroll with shimmer loading effects
- **Visited Indicators**: See which places you've marked as visited with bookmark icons
- **Responsive Design**: Optimized for both iOS and Android

### **Place Details**

- **Hero Image Display**: Large featured image from the place's gallery
- **Image Gallery**: Horizontal scrollable gallery with thumbnail selection
- **Detailed Information**:
  - Place name and country
  - Full description
  - UNESCO website link
  - Visit date (if marked as visited)
- **Bookmark Feature**: Mark/unmark places as visited with visual feedback
- **Navigation**: Seamless back navigation to previous tab

### **Visit Tab**

- **Visited Places List**: View all places you've marked as visited
- **Visit History**: See when you marked each place as visited
- **Remove Functionality**: Remove places from visited list with confirmation
- **Navigation**: Tap to view full place details
- **Empty State**: Helpful guidance when no places are visited yet
- **Pull to Refresh**: Refresh the visited places list

### **Account Tab**

- **User Profile**: View account information
- **Authentication**: Secure login and registration
- **Sign Out**: Log out functionality
- **Profile Management**: User account settings

### **Authentication System**

- **Firebase Authentication**: Secure user registration and login
- **Email/Password**: Traditional authentication method
- **Password Reset**: Forgot password functionality
- **Protected Routes**: Authentication guards for secure access
- **Session Management**: Automatic session handling

## Architecture

### **Tech Stack**

- **React Native**: Cross-platform mobile development
- **Expo Router**: File-based routing system
- **TypeScript**: Type-safe development
- **Firebase**: Backend services
  - **Firebase Auth**: User authentication
  - **Firebase Realtime Database**: Data storage and real-time updates
- **React Query**: Data fetching and state management
- **NativeWind**: Tailwind CSS for React Native
- **Expo Image**: Optimized image loading

### **Project Structure**

```
src/
├── application/          # App-wide logic and guards
├── features/            # Feature-based modules
│   ├── auth/           # Authentication features
│   ├── dashboard/      # Places listing and details
│   └── visit/          # Visited places management
├── shared/             # Shared components and utilities
│   ├── components/     # Reusable UI components
│   └── utils/          # Utility functions
└── assets/             # Images and static assets
```

### **Key Components**

#### **Shared Components**

- `PageWithNavigation`: Consistent page layout with header and navigation
- `Button`: Reusable button component with variants
- `Title`: Typography component with different sizes
- `Shimmer`: Loading skeleton component
- `CustomTabBar`: Custom tab bar with icons

#### **Feature Components**

- `PlaceCard`: Card component for displaying place information
- `PlaceDetailScreen`: Detailed view of a single place
- `VisitTabScreen`: Screen for managing visited places
- `DashboardTabScreen`: Main places listing screen

## Getting Started

### **Prerequisites**

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (for development)

### **Installation**

1. **Clone the repository**

   ```bash
   git clone https://github.com/fachrinfl/unesco-app-clone.git
   cd unesco-app
   ```

2. **Install dependencies**

   ```bash
   npm run reset:module
   ```

3. **Firebase Setup**
   - Create a Firebase project
   - Enable Authentication (Email/Password)
   - Enable Realtime Database
   - Add your Firebase configuration to the app

## Usage Guide

### **Browsing Places**

1. Open the app and navigate to the Home tab
2. Browse through the list of UNESCO World Heritage Sites
3. Use the search bar to find specific places
4. Use the country filter to narrow down results
5. Tap on any place card to view details

### **Marking Places as Visited**

1. Navigate to a place's detail page
2. Tap the bookmark icon in the header
3. The icon will change to indicate the place is now visited
4. Visited places will show a bookmark icon in the main list

### **Managing Visited Places**

1. Go to the Visit tab to see all your visited places
2. Tap on any visited place to view its details
3. Use the "Remove" button to remove places from your visited list
4. Pull down to refresh the list

### **Account Management**

1. Navigate to the Account tab
2. View your profile information
3. Use the sign out button to log out

## 🔧 Development

### **Available Scripts**

```bash
# Start development server
npm run start:server

# Run on iOS
npm run run:ios:production

# Run on Android
npm run run:android:production
```

### **Code Style**

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Component-based architecture
- Feature-based folder structure

### **State Management**

- React Query for server state
- React hooks for local state
- Firebase real-time subscriptions for live updates

## Database Structure

### **Firebase Realtime Database**

```
places/
  {placeId}/
    name: string
    description: string
    country: string
    gallery: string[]
    link: string
    countryLogo: string
    galleryCount: number
    createdAt: string

users/
  {userId}/
    visitedPlaces/
      {placeId}/
        placeId: string
        placeName: string
        country: string
        visitedAt: string
        imageUrl: string
```

## UI/UX Features

### **Design System**

- **Colors**: Consistent color palette with primary, secondary, and accent colors
- **Typography**: Custom font family with different sizes and weights
- **Spacing**: Consistent spacing system using Tailwind classes
- **Components**: Reusable UI components with consistent styling

### **Loading States**

- **Shimmer Loading**: Beautiful loading skeletons for place cards
- **Pull to Refresh**: Refresh data by pulling down
- **Infinite Scroll**: Smooth pagination with loading indicators

### **Responsive Design**

- **Safe Areas**: Proper handling of device safe areas
- **Keyboard Avoidance**: Automatic keyboard handling
- **Cross-platform**: Optimized for both iOS and Android

## Security Features

### **Authentication**

- Secure user registration and login
- Password reset functionality
- Protected routes and guards
- Session management

### **Data Security**

- Firebase security rules
- User-specific data isolation
- Secure API endpoints

## Deployment

### **Expo Build**

```bash
# Build for iOS
npm run build:local:ios:production

# Build for Android
npm run build:local:android:production
```

### **App Store Deployment**

1. Configure app.json with proper app details
2. Build the app using Expo Build
3. Submit to App Store Connect (iOS) or Google Play Console (Android)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- UNESCO for providing World Heritage Sites data
- Expo team for the excellent development platform
- Firebase for backend services
- React Native community for amazing tools and libraries

---

**Built with ❤️ using React Native and Expo**
