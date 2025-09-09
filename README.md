# MeetsApp Frontend

A React Native mobile application built with Expo that connects Small and Medium Enterprises (SMEs), Institutions, and Volunteers for collaborative events and opportunities.

## Features

- **User Authentication**: Secure login and registration for SMEs, Institutions, and Volunteers
- **Event Management**: Create, browse, and manage events
- **Dashboard Views**: Separate dashboards for different user types
- **Real-time Communication**: Connect with backend API for data synchronization
- **Cross-platform**: Runs on iOS and Android devices
- **Modern UI**: Styled with NativeWind (Tailwind CSS for React Native)

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: JavaScript (JSX)
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: React Navigation
- **HTTP Client**: Axios
- **State Management**: React Hooks
- **Backend Integration**: RESTful API with Express.js and MongoDB

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android builds)
- Xcode (for iOS builds, macOS only)

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dev-Muzzamil/MeetsApp_Frontend.git
   cd MeetsApp_Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env` (if available) or create `.env`
   - Add your backend API URL:
     ```
     BASE_URL=http://your-backend-url:port
     ```

4. **Configure IP for backend connection:**
   - Run the IP setup script:
     ```bash
     node set-ip.js
     ```

## Usage

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Run on device/emulator:**
   - For Android: `npm run android`
   - For iOS: `npm run ios`
   - Or scan QR code with Expo Go app

3. **Build for production:**
   - Debug APK: `cd android && ./gradlew assembleDebug`
   - Release APK: `cd android && ./gradlew assembleRelease`

## Project Structure

```
MeetsApp-frontend/
├── android/                 # Android build files
├── api/                     # API client functions
├── components/              # Reusable UI components
│   ├── AuthScreen.jsx       # Authentication screens
│   ├── CreateEventScreen.jsx # Event creation
│   ├── SMEDashboard.jsx     # SME dashboard
│   └── ...
├── utils/                   # Utility functions
├── App.js                   # Main app component
├── babel.config.js          # Babel configuration
├── package.json             # Dependencies and scripts
└── tailwind.config.js       # Tailwind CSS configuration
```

## API Integration

The app communicates with a backend API for:
- User authentication and profiles
- Event creation and management
- Institution and SME data
- Volunteer applications

Ensure the backend server is running and accessible via the configured BASE_URL.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## Troubleshooting

- **Backend Connection Issues**: Verify BASE_URL in `.env` and ensure backend is running
- **Build Errors**: Clean Gradle cache with `cd android && ./gradlew clean`
- **Metro Bundler Issues**: Clear cache with `npx expo start --clear`

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact the development team.

---

**Note**: This is the frontend component of the MeetsApp project. The backend repository can be found at [MeetsApp Backend](https://github.com/Dev-Muzzamil/MeetsApp_Backend).</content>
<parameter name="filePath">d:\syedm\Projects\MAD\MeetsApp-frontend\README.md
