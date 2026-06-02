# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size.
- See the social media share links when they click the share icon.
- Experience a seamless "click-outside-to-close" interaction on the share menu.

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (Flexbox for layout)
- CSS Anchor Positioning API (for the desktop share menu)
- Mobile-first workflow
- Vanilla JavaScript (for toggle logic and event listener management)

### What I learned

This project was an excellent exercise in DOM manipulation and responsive UI patterns. I learned how to manage event listeners dynamically to ensure the share menu closes when a user clicks away, while preventing the trigger button itself from immediately re-opening the menu.

One of the highlights was experimenting with **CSS Anchor Positioning**. It’s a powerful, modern way to attach popups to elements without needing complex absolute positioning calculations.

Here is a snippet of the logic I used to ensure a clean "click-outside" experience:

```js
function closePopup(event) {
  // Check if the click is outside the popup and the toggle button
  if (!popup.contains(event.target) && !toggleReset.contains(event.target)) {
    popup.classList.remove("active");
    triangle.classList.remove("active");
    document.removeEventListener("click", closePopup);
  }
}
```

### Continued development

- In future projects, I want to further refine my use of modern CSS features like ```@position-try``` to ensure that popups and menus automatically reposition themselves if they hit the edge of the viewport. I also plan to focus more on accessibility, specifically ensuring the share menu is keyboard-navigable.

### AI Collaboration

I utilized AI assistance throughout this project to streamline my workflow and overcome specific technical hurdles.

- Tools Used: AI coding assistant.

- How I Used It:

  - Brainstorming: Conceptually mapped out the "click-outside-to-close" logic to avoid event-propagation conflicts.

  - CSS Refinement: Troubleshooted layout overflows and implemented the pop-up triangle using CSS borders/transforms.

  - Debugging: Resolved positioning conflicts between CSS Anchor Positioning and mobile layout requirements.

- What Worked Well: The AI provided deep explanations for why specific properties like **pointer-events** were needed, which turned bugs into learning opportunities.

- What Didn't: The AI sometimes suggested bleeding-edge CSS features that required manual browser-compatibility checks.

## Author

- Frontend Mentor - [@free-care](https://www.frontendmentor.io/profile/free-care)
- GitHub - [@free-care](https://github.com/free-care?tab=repositories)