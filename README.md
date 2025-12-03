# Weather Widget

A customizable weather widget built with Vue 3, TypeScript, and Webpack. This widget can be embedded on websites and displays real-time weather data from OpenWeatherMap API.

## Features

- 🌍 **Geolocation Support**: Automatically detects user's location on first visit
- 💾 **Local Storage**: Saves configuration and persists across sessions
- 🎨 **Modern UI**: Clean, responsive design with smooth animations
- 🔄 **Real-time Updates**: Fetches current weather data for multiple cities
- ⚙️ **Easy Configuration**: Add, remove, and reorder cities via settings panel
- 📦 **Embeddable**: Can be embedded on any website using a script tag

## Tech Stack

- **Vue 3** - Progressive JavaScript framework (Composition API)
- **TypeScript** - Type-safe development
- **Webpack** - Module bundler
- **Babel** - JavaScript compiler
- **SCSS** - Enhanced CSS with variables and nesting
- **VueUse** - Collection of Vue composition utilities

## Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

## Usage

### Development

1. Clone the repository
2. Install dependencies: `pnpm install`
3. Start dev server: `pnpm dev`
4. Open http://localhost:9000

### Production

1. Build the widget: `pnpm build`
2. Include the built `widget.js` in your HTML:

```html
<script src="dist/widget.js"></script>
```

## Configuration

The widget automatically:

- Requests user location on first visit (with fallback to default cities)
- Saves all settings to browser's local storage
- Restores previous configuration on subsequent visits

## API Key

The widget uses OpenWeatherMap API. The API key is currently hardcoded in `src/composables/useWeatherApi.ts`. For production use, consider moving it to environment variables.

## License

ISC
