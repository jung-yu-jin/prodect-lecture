# Project Blueprint

## Overview

This project is a simple, framework-less web application that serves as a lottery number generator. It's built using modern HTML, CSS, and JavaScript, leveraging Web Components for modularity.

## Current State: Style, Design, and Features

The application currently has the following features:

*   **Lottery Number Generation:** Generates a set of 6 unique random numbers between 1 and 45.
*   **Web Component for Numbers:** Uses a custom element (`lotto-ball`) to display each generated number in a styled "ball."
*   **Modern & Responsive UI:**
    *   A clean, centered layout.
    *   A "Generate" button with interactive effects.
    *   Styled display for the lottery numbers.
    *   Uses CSS Variables for easy theming.
    *   Responsive design that adapts to different screen sizes.

## Current Plan

The current plan is to build the initial version of the Lotto Number Generator.

1.  **Modify `index.html`**: Set up the basic structure with a title, a container for the generator, a button, and a results area.
2.  **Modify `style.css`**: Create a modern and visually appealing design with styles for the container, button, and the lottery number balls.
3.  **Modify `main.js`**:
    *   Define a `LottoBall` custom element to display each number.
    *   Implement the logic to generate 6 unique random numbers from 1 to 45.
    *   Add an event listener to the button to trigger the generation and display of the numbers.
