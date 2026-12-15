
---
title: "Balanskin."
subtitle: "Small rituals for your everyday life"
date: "2026"
lang: en
author: Giorgia Bottinelli
---

## The Idea

**Balanskin** is a website dedicated to skincare,
wellbeing and finding balance in everyday life.

The idea comes from my personal experience with
acne and my relationship with skincare.

<div align="left">
  <img src="./imgs/myphoto.jpg" width="20%">
</div>

---

## Concept and Mission

* Share personal experiences and honest product reviews.
* Promote a simple approach to skincare.
* Encourage a healthier relationship with everyday routines.

**Balance, rather than perfection.**

---

## Visual Identity

* A warm colour palette: cream, pink and plum.
* **Lora** as the main font.
* Personal photography.
* A simple, editorial aesthetic.

<div align="right">
  <img src="./imgs/colors.jpg" width="30%">
</div>

The aim is to create a welcoming and relaxing
digital environment.
---

## Technologies Used

* **HTML** — structure and content.
* **CSS** — visual identity and responsiveness.
* **JavaScript** — interactivity and cookies.
* **Bootstrap** — carousel and responsive navigation.
* **Spotify** — embedded playlists.
* **GitHub Pages** — website publication.

This presentation uses **Markdown**, **Pandoc**,
**Reveal.js** and **CSS**.

---

## Website Structure

The main folder contains:

* `Balanskin.html` — homepage, routines and reviews.
* `lifestyle.html` — lifestyle articles and advice.
* `balanskin-style.css` — shared styling.
* `balanskin-script.js` — interactive elements.

Images and presentation files are organised
in separate folders.

---

## CSS: Visual Identity

A consistent colour palette and typography
are shared across both pages.

```css
html,
body {
    font-family: "Lora", serif;
    color: #593B46;
    background-color: #FFF5EF;
}
```

---

## CSS: Responsiveness

Flexbox and media queries adapt the layout
to different screen sizes.

```css
@media (min-width: 750px) {

    .about-me {
        display: flex;
        align-items: center;
    }
}
```

---

## JavaScript: Daily Rituals

Visitors can switch between morning and evening
skincare routines, each with a different colour
palette and Spotify playlist.

```javascript
function showMorning() {

    document.getElementById("morning").style.display = "block";

    document.getElementById("night").style.display = "none";
}
```

---

## JavaScript: Cookies

A cookie remembers the visitor's name for 30 days,
allowing the website to recognise returning visitors.

```javascript
let user = getCookie("username");

setCookie("username", user, 30);
```

*You're glowing today. It's nice to see you again!*

---

## Bootstrap

Bootstrap components were adapted
to the website's visual identity:

* Interactive product review carousel.
* Responsive hamburger navigation.
* Icons for navigation and social media.

---

## Future Development

* Expand the product reviews and lifestyle sections.
* Introduce contact forms and email communication.
* Allow readers to share their experiences,
  questions and suggestions.
* Introduce more participatory elements,
  encouraging interaction and feedback.

---

## Social Media Strategy

Develop an active presence on **Instagram**
and **TikTok**.

* Skincare education and product reviews.
* Personal experiences and everyday routines.
* Direct interaction with readers.
* Building a community around skincare and wellbeing.

---

## Lessons Learnt

* Understanding the relationship between HTML,
  CSS and JavaScript.
* Creating an interactive and responsive website.
* Adapting existing boilerplates to my own design.
* Organising and publishing a website through GitHub.

---

## Difficulties

* Understanding and adapting JavaScript functions.
* Personalising Bootstrap components.
* Managing responsiveness across different devices.
* Solving image-loading issues on smartphones.

---

## Sources and AI Fair Use

Course materials and boilerplates provided
the foundation of the project.

External resources:

Bootstrap, Bootstrap Icons, Google Fonts,
Spotify and TutorialsPoint.

Generative AI tools were used purely as a learning tool and assistant for CSS code, issues with image loading and importing .css style into this presentation.

Project by **Giorgia Bottinelli** (2026).
