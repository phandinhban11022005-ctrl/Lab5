# Lab 5: React Router Quiz Application

This is a React Router demonstration project for Lab 5, featuring an interactive quiz application with multiple pages.

## Features

- **Home Page**: Welcome page with image carousel showcase
- **News Page**: Display of latest food and culinary news articles with images
- **Quiz Page**: Interactive quiz with 8 multiple-choice questions
- **Contact Page**: Contact form for user inquiries
- **About Page**: Information about the application and its technology stack
- **Navigation**: React Router for seamless page navigation

## Project Structure

```
Lab5/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Home.js
│   │   ├── News.js
│   │   ├── Quiz.js
│   │   ├── Contact.js
│   │   └── About.js
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── App.css
├── images/
│   ├── event-1.jpg to event-8.jpg
│   ├── menu-01.jpg to menu-08.jpg
│   ├── slide1.jpg, slide2.jpg, slide3.jpg
├── package.json
└── README.md
```

## Installation

1. **Install Node.js** (if not already installed)

2. **Navigate to the project directory**:
   ```bash
   cd Lab5
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Application

```bash
npm start
```

This will open the application in your browser at `http://localhost:3000`

## Building for Production

```bash
npm build
```

## Technologies Used

- **React 18**: JavaScript library for building user interfaces
- **React Router v6**: Declarative routing for React
- **React Bootstrap 5**: Bootstrap components for React
- **Bootstrap 5**: CSS framework for responsive design

## Components

### App.js
Main component that sets up routing and navigation bar using React Router.

### Pages
- `Home.js`: Home page with carousel slides
- `News.js`: News page displaying food-related articles
- `Quiz.js`: Interactive quiz component with state management
- `Contact.js`: Contact form component
- `About.js`: Information about the application

## Features Highlights

### React Router Usage
- `BrowserRouter` for client-side routing
- `Routes` and `Route` for defining page routes
- `Link` component for navigation without page reload

### State Management
- Quiz component uses `useState` for tracking questions, scores, and selected answers
- Contact form uses `useState` for form data management

### Bootstrap Integration
- Responsive grid system with `Container`, `Row`, `Col`
- Navigation bar with `Navbar` component
- Cards for news display
- Forms with validation
- Carousel for image slides

## Author
Lab 5 - React Router Demonstration

## License
MIT
