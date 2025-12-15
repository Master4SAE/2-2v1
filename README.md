# Three.js + Rapier Physics App

This is a modular 3D web application featuring a physics-enabled scene with teleportation and object spawning.

## Prerequisites

- [Node.js](https://nodejs.org/) (version 16 or higher recommended)

## How to Run

1.  **Install Dependencies**
    Open your terminal in the project directory and run:
    ```bash
    npm install
    ```
    This will install `three`, `@dimforge/rapier3d-compat`, and `vite`.

2.  **Start Development Server**
    Run the following command to start the local server:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**
    The terminal will show a local URL (usually `http://localhost:5173`). Open this link in your web browser.

## Features

- **Teleportation**: Click on the floor (green circle) to teleport the red player box.
- **Control Panel**: Use the buttons on the right to spawn dynamic cubes and spheres.
- **Physics**: Objects interact with gravity, the floor, and each other.

## Project Structure

- `src/core`: Scene management.
- `src/physics`: Rapier physics world setup.
- `src/world`: Floor, lighting, and object spawning logic.
- `src/player`: Player entity and controls.
- `src/ui`: User interface overlay.
