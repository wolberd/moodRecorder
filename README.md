# Mood Recorder App

A beautiful and intuitive web application for tracking activities and mood changes. Users can record activities with descriptions and track how their mood changes before and after each activity.

## Features

- **Activity Tracking**: Record activities with titles and descriptions
- **Mood Monitoring**: Track mood before and after activities
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Local Storage**: Data persists between sessions
- **Recent Activities**: View activities ordered by most recent first
- **Mobile Friendly**: Responsive design that works on all devices

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the App

Start the development server:

```bash
npm run dev
```

The app will open in your browser at `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

## How to Use

1. **Home Page**: View all your recorded activities ordered by most recent
2. **Add Activity**: Click the floating "+" button to add a new activity
3. **Record Activity**: Fill in the activity title, description, and select your mood before and after
4. **Save**: Click "Save Activity" to record your entry
5. **View History**: Return to the home page to see all your activities

## Mood Options

The app uses a 5-point mood scale:
- Very Happy 😄
- Happy 🙂
- Neutral 😐
- Sad 😔
- Very Sad 😢

## Data Storage

All data is stored locally in your browser's localStorage, so your activities will persist between sessions but are private to your device.

## Technology Stack

- **React 18**: Modern React with hooks
- **React Router**: Client-side routing
- **Vite**: Fast build tool and dev server
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with gradients and animations

## Project Structure

```
src/
├── components/
│   ├── Home.jsx          # Home page with activity list
│   ├── AddActivity.jsx   # Form to add new activities
│   └── ActivityCard.jsx  # Individual activity display
├── App.jsx               # Main app component with routing
├── main.jsx              # React entry point
└── index.css             # Global styles
```

## Contributing

Feel free to submit issues and enhancement requests! 