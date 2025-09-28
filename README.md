# Receipt Tracking App

A mobile application for tracking receipts and managing expenses built with React Native and Expo.

## Features

- 📱 Cross-platform support (iOS and Android)
- 🧾 Receipt tracking and management
- 📊 Expense overview and history
- 🎨 Clean, intuitive user interface
- 🔄 Offline-first architecture
- ☁️ Cloud synchronization (planned)

## Tech Stack

- **Framework**: React Native
- **Development Platform**: Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State Management**: React Hooks
- **UI Components**: Custom components with React Native

## Project Structure

```
receipt-tracking-app/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation setup
│   ├── services/           # API and external services
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── constants/          # App constants and configuration
├── assets/                 # Images, fonts, and other assets
├── App.tsx                # Main app component
├── app.json               # Expo configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (LTS version 18.x or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (macOS) or Android Emulator (for local testing)
- Expo Go App (for testing on physical devices)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd receipt-tracking-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on your preferred platform**

   - **iOS Simulator**: Press `i` in the terminal or scan QR code with Camera app
   - **Android Emulator**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Physical Device**: Scan QR code with Expo Go app

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start the app on Android
- `npm run ios` - Start the app on iOS
- `npm run web` - Start the app in web browser
- `npm test` - Run tests

## Screens Overview

### Home Screen
- Main dashboard with quick action buttons
- Recent expenses overview
- Navigation hub to other screens
- Empty state for new users

### Inner Page Template
- Generic template for future features
- Consistent header with back navigation
- Loading states and error handling
- Customizable content area

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React Native best practices
- Implement proper error handling
- Use functional components with hooks

### Component Structure
- Keep components small and focused
- Use custom hooks for shared logic
- Implement proper prop types
- Follow accessibility guidelines

### State Management
- Use React Context for global state
- Implement local state with useState/useReducer
- Consider Redux Toolkit for complex state

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@example.com or create an issue in the repository.

## Roadmap

- [ ] Receipt image upload and OCR
- [ ] Category management
- [ ] Search and filtering
- [ ] Export functionality
- [ ] Cloud backup and sync
- [ ] Receipt sharing
- [ ] Budget tracking
- [ ] Analytics and insights