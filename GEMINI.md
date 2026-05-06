# Modern Snake Game Project

This project is a modern, sleek implementation of the classic Snake game, focusing on "glatt" (smooth) aesthetics and interactive feedback.

## Project Overview
The game uses a dark-themed UI with neon accents, smooth movement through interpolation, and a particle system for visual "juice." It is built entirely with standard web technologies (HTML/CSS/JS) and does not require any external dependencies or build tools.

### Key Technologies
- **HTML5 Canvas:** Used for high-performance rendering of the game field.
- **Vanilla JavaScript (ES6+):** Handles game logic, movement interpolation, and input processing.
- **Web Audio API:** Generates procedural sound effects (eating, game over) without external audio files.
- **CSS3:** Implements a modern "Glassmorphism" UI for the score display and overlays.

## Architecture
- `index.html`: The entry point. Contains the Canvas element and the UI overlays.
- `style.css`: Defines the visual style, including the dark mode theme, Glassmorphism effects, and layout.
- `script.js`: The heart of the game. Includes:
    - **Game Loop:** Uses `requestAnimationFrame` for a smooth 60 FPS experience.
    - **Interpolation:** Calculates sub-frame positions for perfectly fluid movement.
    - **Particle System:** Manages visual effects when the snake consumes food.
    - **Sound System:** Synthesizes audio real-time via the Web Audio API.
    - **Logic:** Handles snake growth, collisions (self and wall wrap-around), and speed scaling.

## Building and Running
1.  **Run:** Open `index.html` in any modern web browser.
2.  **Controls:** Use the **Arrow Keys** to steer the snake.
3.  **Note:** Sound will be enabled after the first key press (browser audio policy).

## Development Conventions
- **Visuals:** Stick to the "Modern-Glatt" aesthetic (gradients, glow effects, rounded corners).
- **Performance:** Maintain the interpolation-based movement to ensure 60 FPS fluidity.
- **Audio:** Prefer procedural sound generation over static assets where possible.
- **Logic:** Follow the 180-degree turn restriction and the wrap-around wall mechanic.

## Key Documentation Files
- `snake_game_design.md`: Detailed design decisions and UX rationale.
- `snake_projektplan.md`: The original step-by-step development roadmap.
