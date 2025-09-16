# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Polish e-learning platform prototype focused on negotiation training. The application is a single-page vanilla JavaScript application that loads course content from JSON and provides interactive features like quizzes and checklists.

## File Structure

- `index.html` - Main HTML file with sidebar navigation and content area
- `script.js` - Core JavaScript functionality for the e-learning platform (13KB+)
- `style.css` - Complete CSS styling including responsive design and interactive elements
- `kurs.json` - Course content data (28KB) containing all modules, chapters, and course structure
- `package-lock.json` - Minimal package file (no dependencies)

## Architecture

### Core Application Structure
- **Single-page application** using vanilla JavaScript (no frameworks)
- **Sidebar navigation** with expandable modules and chapters
- **Dynamic content loading** from JSON data
- **State management** using localStorage for completed modules
- **Event delegation** pattern for handling dynamic content interactions

### Key Components

1. **Course Data Structure** (`kurs.json`):
   - Course title and modules array
   - Each module contains: id, title, introduction (optional), and chapters array
   - Chapters contain title and HTML content

2. **Main Application Logic** (`script.js`):
   - Course initialization and agenda generation
   - Chapter/module navigation and content display
   - Interactive quiz functionality with built-in questions and results
   - Checklist forms with localStorage persistence
   - Module completion tracking

3. **Interactive Features**:
   - **Quiz system**: 10-question personality test for negotiation styles with A/B/C answers
   - **Checklist forms**: Preparation checklists with auto-save to localStorage
   - **Progress tracking**: Visual indicators for completed modules
   - **Module completion**: Button to mark modules as finished

### Key Functions
- `inicjalizujKurs()` - Initializes course from JSON data
- `generujAgende()` - Builds sidebar navigation
- `wyswietlRozdzial()` - Displays chapter content and handles interactive elements
- `inicjalizujQuiz()` - Sets up interactive quiz functionality
- `inicjalizujCheckliste()` - Initializes form elements with localStorage

## Development Commands

This project has no build process or dependencies. Development is done directly with static files:

- **Development**: Open `index.html` directly in browser or use a local server
- **Testing**: Manual testing in browser (no automated tests)
- **Linting**: No linting setup (vanilla JS/CSS/HTML)

## Content Management

Course content is stored in `kurs.json` with a hierarchical structure:
- Course contains modules (10 total)
- Modules contain chapters (typically 3 per module)
- Content is written in HTML and embedded in JSON strings
- Module 1 is fully developed, others have placeholder content

## Interactive Elements

1. **Quiz System**:
   - Hardcoded 10-question negotiation style assessment
   - Three personality types: Cooperative, Competitive, Analytical
   - Results calculated based on A/B/C response patterns

2. **Forms**:
   - Preparation checklists with multiple input types
   - Auto-save functionality using localStorage
   - Form data persists across sessions

3. **Progress Tracking**:
   - Completed modules stored in localStorage as Set
   - Visual checkmarks for completed modules
   - Module completion affects navigation display

## Browser Compatibility

- Uses modern JavaScript (ES6+) features
- CSS Flexbox for layout
- LocalStorage for data persistence
- No polyfills or compatibility layers