GitHub Profile Finder - Aurora Edition
A visually stunning and highly interactive web application for searching GitHub users, built with React and styled with Tailwind CSS. This project goes beyond a simple search interface, offering a unique "glassmorphism" UI with a dynamic, animated aurora background and an interactive glowing border effect.

Features
Dynamic User Search: Fetches and displays GitHub user profiles in real-time using the official GitHub API.

Glassmorphism UI: A sleek, modern interface with a frosted glass effect that provides depth and a professional feel.

Live Aurora Background: A subtly animated, multi-colored aurora in the background creates a captivating and unique user experience.

Interactive Glow Effect: The profile card features a soft, glowing border that follows the user's cursor, adding a layer of interactivity.

Smooth Animations: All elements, from loading spinners to the profile card display, appear with fluid, custom animations.

Responsive Design: The layout is fully responsive and looks great on all devices, from mobile phones to desktop monitors.

Complete Profile View: Displays essential user information, including avatar, bio, followers, following count, and the number of public repositories.

Getting Started
Follow these instructions to set up and run the project on your local machine.

Prerequisites
Make sure you have the latest versions of Node.js and npm (Node Package Manager) installed. You can download them from nodejs.org.

Installation & Setup
Create a new React project:
Open your terminal and use Create React App to bootstrap a new project.

npx create-react-app github-profile-finder

Navigate into the project directory:

cd github-profile-finder

Install Tailwind CSS:
This project relies on Tailwind CSS. Install it and its peer dependencies, then generate the necessary configuration files.

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Configure Tailwind's Template Paths:
Open the tailwind.config.js file and configure the content array to include your source files.

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

Add Tailwind Directives to your CSS:
Open the ./src/index.css file, clear its contents, and add the following lines:

@tailwind base;
@tailwind components;
@tailwind utilities;

Replace the App Component Code:
Open the src/App.js file, delete all the boilerplate code, and replace it with the React code provided for the GitHub Profile Finder.

Running the Application
With the setup complete, you can start the development server:

npm start

The application will automatically open in your browser at http://localhost:3000.

Technologies Used
React: A JavaScript library for building user interfaces.

Tailwind CSS: A utility-first CSS framework for rapid UI development.

GitHub API: Used to fetch user profile data.
