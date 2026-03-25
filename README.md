# CA Advisory | Premium CloudyWeb Variant

This is a visually distinct, modern, premium version of the CA Advisory static website. The new variant entirely replaces the standard grid geometry with an **organic and fluid** visual language, incorporating deep navy backgrounds, glowing vibrant cyan/teal accents, and a custom floating-card directional scroll architecture.

## 🚀 Key Features

*   **Organic Visual Language**: No sharp edges, no standard rectangles, and no pills/capsules. All UI components utilize fluid, pebble-style asymmetric border radii that shift organically on hover.
*   **Deep Gradient Color System**: The background consists of a dark Slate/Navy overlapping gradient palette accented with glowing cyan layered SVG-like CSS blobs, providing high contrast and a deeply premium, trusting feel.
*   **Floating Overlapping Layout**: The rigid flex grids have been replaced with staggered negative margins, transforms, and specific z-index stacking to simulate floating cards at different depths.
*   **Dynamic Scroll Animations**: Cards "reveal from space"—animating into view independently from various angles (left, right, bottom) instead of standard linear fade-ups.
*   **Desktop Parallax Float**: On Desktop views, an active requestAnimationFrame engine subtly adjusts vertical translation based on scroll position to increase 3D parallax depth.

## 📱 Mobile Preferred Design
The design was built strictly keeping **mobile performance and readability** as a priority. On mobile viewports:
*   Floating cards transition from a scattered absolute feel to a beautiful, clean **vertical stacked overlap**.
*   The negative margin logic ensures the UI feels cohesive and layered, rather than just forcing 100% width boxes stacked on top of each other.
*   Glassmorphic navigation minimizes gracefully to an animated hamburger toggle.

## 🛠️ File Structure

*   `index.html` - The core content. (Structure was completely maintained and pristine).
*   `css/style.css` - The rewritten fluid and deep-navy organic style system.
*   `js/main.js` - The advanced vanilla Javascript logic for dynamic scroll animations and staggered observers.
