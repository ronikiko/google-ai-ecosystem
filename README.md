# Google AI Ecosystem Visualization

A responsive, interactive visualization of the Google AI ecosystem, featuring a dual-view interface that showcases models, tools, and research initiatives.

## Features

### 1. **Grid View (Google Labs Style)**

- **Premium Aesthetic**: Inspired by Google Labs, featuring solid category colors (Gold, Blue, Purple) and `Instrument Serif` typography.
- **Interactive Cards**: Large, responsive cards with subtle parallax effects and "watermark" background icons.
- **Smart Filtering**: Dropdown category filter integration in the navigation bar.

### 2. **Ecosystem Map (Graph View)**

- **Interactive Visualization**: A dynamic node-link diagram showing the relationships between Google's AI initiatives.
- **Responsive Layout**:
  - **Desktop**: Radial layout with flow animations.
  - **Mobile**: Vertical tree hierarchy for better readability on small screens.
- **Immersive Effects**: 3D mouse-follow parallax and background particle system for depth.

## Tech Stack

- **Framework**: Vue 3
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Variables, Flexbox, Grid) + Animations
- **Icons**: `lucide-vue-next` for consistent iconography
- **Fonts**: `Instrument Serif` (Headings), `DM Sans` (Body), `Space Mono` (Technical details)

## Setup

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Run Development Server**:

    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Project Structure

- `src/components/`: Reusable UI components (`ModelCard`, `EcosystemGrid`, `CategoryFilter`).
- `src/views/`: Main page views (`GridView`, `GraphView`).
- `src/data/`: Centralized JSON data for the ecosystem items.
- `src/router/`: Vue Router configuration.

---

_Created by ronikiko as a concept demonstration._
