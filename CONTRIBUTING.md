# Contributing to Email Editor

Thank you for your interest in contributing! This guide will help you get started.

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup

1. **Clone and install**
   ```bash
   git clone https://github.com/yourusername/email-editor.git
   cd email-editor
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   The app opens at http://localhost:5173

## Development Workflow

### Code Quality

```bash
# Lint and fix code style
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting without changing files
npm run format:check

# Run tests
npm run test

# Run tests with UI
npm run test:ui
```

### Before Committing

1. Format your code: `npm run format`
2. Run linter: `npm run lint:fix`
3. Run tests: `npm run test`
4. Build: `npm run build`

### Git Workflow

- Create a new branch: `git checkout -b feature/your-feature-name`
- Make your changes
- Commit with clear messages: `git commit -m "Add feature description"`
- Push to your fork: `git push origin feature/your-feature-name`
- Create a Pull Request

## Project Structure

```
src/
├── components/          # Vue components
│   ├── BlockLibrary.vue # Available blocks
│   ├── EmailBlock.vue   # Individual block
│   └── EmailEditor.vue  # Main editor
├── __tests__/          # Unit tests
├── App.vue             # Root component
├── main.js             # Entry point
└── style.css           # Global styles
```

## Component Guidelines

- Use PascalCase for component names
- Use Composition API with `<script setup>`
- Add unit tests for new features
- Keep components focused and reusable

## Pull Request Guidelines

- Keep PRs focused on a single feature/fix
- Write descriptive commit messages
- Update tests for any changes
- Ensure all checks pass before requesting review

## Testing

We use Vitest for unit testing.

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run with UI
npm run test:ui

# Generate coverage report
npm run test -- --coverage
```

## Questions?

Feel free to open an issue or reach out to the maintainers.

Happy coding! 🚀
