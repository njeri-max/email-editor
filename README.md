# Email Editor

A modern, drag-and-drop email editor built with Vue.js 3, Tailwind CSS, and Vite. Perfect for building responsive email templates with an intuitive, code-free interface.

## Features

- **Drag & Drop Editor** - Easily reorder and reorganize email blocks without writing any code
- **Responsive Design** - Built with Tailwind CSS to ensure your emails look great on all devices
- **Component Library** - Use pre-built blocks including headers, text, buttons, images, and dividers
- **Live Editing** - Edit block content in real-time and see changes instantly
- **Comprehensive Testing** - Full test coverage with Vitest to ensure reliability
- **Fast Development** - Powered by Vite for instant hot module reloading during development

## Tech Stack

- **Vue.js 3** - Modern JavaScript framework with Composition API support
- **Vite** - Lightning-fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **vue-draggable-plus** - Smooth drag and drop functionality for blocks
- **Vitest** - Fast unit testing framework
- **Axios** - HTTP client for API integrations
- **ESLint & Prettier** - Code quality and formatting tools

## How to Use This Project

### Prerequisites

Before you start, make sure you have:
- Node.js version 16 or higher installed
- npm (comes with Node.js) or yarn as your package manager

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
   This downloads all the required packages needed to run the project.

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Your browser will automatically open at `http://localhost:5173` (or the next available port). You can now drag and drop blocks to build email templates in real-time.

3. **Build for production**
   ```bash
   npm run build
   ```
   Creates an optimized production build in the `dist/` folder, ready to deploy.

4. **Run tests**
   ```bash
   npm test
   ```
   Runs the unit tests to ensure everything works correctly.

5. **Format and lint your code**
   ```bash
   npm run lint         # Check for code style issues
   npm run lint:fix     # Automatically fix linting issues
   npm run format       # Format code with Prettier
   npm run format:check # Check if code is properly formatted
   ```

### Using Docker (Optional)

If you prefer to run the project in a Docker container:

```bash
docker-compose up
```

Then visit `http://localhost:5173` in your browser.

## Project Structure

```
email-editor/
├── src/
│   ├── components/
│   │   ├── EmailEditor.vue      # Main editor canvas with drag-and-drop
│   │   ├── EmailBlock.vue       # Individual block renderer
│   │   └── BlockLibrary.vue     # Sidebar with available block types
│   ├── __tests__/
│   │   └── EmailBlock.spec.js   # Component tests
│   ├── App.vue                  # Root application component
│   ├── main.js                  # Application entry point
│   └── style.css                # Global styles
├── dist/                        # Production build output (generated)
├── index.html                   # Main HTML file
├── vite.config.js              # Vite configuration
├── vitest.config.js            # Test runner configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── .eslintrc.cjs               # ESLint rules
├── .prettierrc.json            # Prettier formatting rules
└── package.json                # Project dependencies and scripts
```

## Understanding the Components

### EmailEditor
This is the main canvas where your email takes shape. It displays all the blocks you've added and lets you drag them around to reorder them. The component handles all the drag-and-drop logic.

### EmailBlock
Each piece of content in your email is a block. EmailBlock renders the different types:
- **Header blocks** - Large text for titles and headlines
- **Text blocks** - Regular paragraphs and body copy
- **Button blocks** - Clickable call-to-action buttons
- **Image blocks** - Insert and edit images
- **Divider blocks** - Visual separators between sections

### BlockLibrary
The sidebar on the left where you find all available block types. Click any block type to add it to your email.

## Writing and Running Tests

Tests help ensure the editor works correctly. To run them:

```bash
npm test              # Run all tests once
npm test -- --watch   # Run tests in watch mode (re-run on file changes)
npm run test:ui       # Open an interactive test interface
```

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## Roadmap

This project provides a solid foundation that can be extended with features like:
- Email preview across different email clients
- Template library and saving
- Integration with email service providers
- Advanced styling options
- A/B testing capabilities
- Scheduled sending functionality

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Questions?

If you run into any issues or have questions about how to use the editor, please open an issue on GitHub.
