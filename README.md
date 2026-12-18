# Hidden Corners of India 🇮🇳

**Discover India beyond the ordinary!**

Hidden Corners of India is a responsive travel discovery website that introduces people to some of India's lesser-known destinations. From dramatic landscapes and peaceful valleys to cultural landmarks and ancient heritage sites, it encourages visitors to explore places beyond the usual tourist attractions.

Built with HTML, CSS and JavaScript, this project focuses on responsive design, real content and simple interactive experiences.

## Live Demo

[View Hidden Corners of India](https://aishwaryaa-a.github.io/Hidden-Corners-of-India/)

## Features

### 1. Discover Destinations

Six carefully selected destinations across India:

- **Gandikota, Andhra Pradesh:** a dramatic gorge and historic fort.
- **Ziro Valley, Arunachal Pradesh:** a valley of hills, forests and rich tribal culture.
- **Majuli, Assam:** a river island known for its cultural heritage and peaceful surroundings.
- **Chettinad, Tamil Nadu:** traditional mansions, architecture and cuisine.
- **Dholavira, Gujarat:** an archaeological site of the Indus Valley Civilization.
- **Mawlynnong, Meghalaya:** a green village known for community-led cleanliness.

Each destination includes a photograph, an introduction, reasons to visit and the recommended travel season.

### 2. Travel Inspiration

An interactive section with six travel-themed cards: mountains, beaches, historical places, deserts, flower valleys and waterfalls. Select **Discover More** to reveal a description and suggested destinations, and **Go Back** to return.

### 3. Interactive Elements

- Smooth scrolling between sections
- Flip cards in the travel inspiration section
- Back to Top button for easier navigation
- Clickable Google and YouTube logos linking to relevant searches

## Responsive Design

The layout adapts to different screen sizes using CSS Grid and media queries.

| Screen size | Layout |
|---|---|
| Mobile (below 700px) | Single column |
| Tablet (700px to 999px) | Two columns |
| Desktop (1000px and above) | Three columns |

Tested at **375px**, **768px** and **1200px**, with no horizontal scrolling at 375px.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Styling, layout and responsiveness |
| JavaScript | Interactive cards and Back to Top button |
| Google Fonts | Typography (Fraunces and Karla) |

No external frameworks or libraries are required.

## Project Structure

```
Hidden-Corners-of-India/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── hero.jpg
    ├── gandikota.jpg
    ├── ziro.jpg
    ├── majuli.jpg
    ├── chettinad.jpg
    ├── dholavira.jpg
    ├── mawlynnong.jpg
    ├── mountain.jpg
    ├── beach.jpg
    ├── hampi.jpg
    ├── desert.jpg
    ├── flowers.jpg
    ├── ocean.jpg
    ├── google.png
    └── yt.png
```

## How to Run

No installation or build step is needed.

1. Clone the repository:

   ```bash
   git clone https://github.com/Aishwaryaa-A/Hidden-Corners-of-India.git
   ```

2. Open the project folder.
3. Open `index.html` in your browser.

An internet connection is needed to load Google Fonts and the external search links.

## Design and Development Decisions

- **Mobile first:** the base CSS is the phone layout, and media queries add columns on larger screens.
- **CSS Grid:** gives flexible destination and inspiration card layouts.
- **Images never overflow:** images use `max-width: 100%`, and `object-fit: cover` with a fixed aspect ratio keeps cards consistent.
- **Consistent styling:** CSS variables hold the reusable colours.
- **Small JavaScript:** it only flips the inspiration cards and powers the Back to Top button. The rest of the page works without it.
- **Real content:** every section is about actual places, with no lorem ipsum.
- **Accessibility:** every image has descriptive `alt` text.

## Future Improvements

- Add a functional navigation menu
- Add destination search and filtering
- Include interactive maps and location details
- Add more lesser-known destinations from other Indian states
- Compress images further for faster loading
- Improve keyboard navigation and accessibility

## Image Credits

| Image | Photographer / Source | Licence |
|---|---|---|
| hero.jpg | | |
| gandikota.jpg | | |
| ziro.jpg | | |
| majuli.jpg | | |
| chettinad.jpg | | |
| dholavira.jpg | | |
| mawlynnong.jpg | | |
| mountain.jpg | | |
| beach.jpg | | |
| hampi.jpg | | |
| desert.jpg | | |
| flowers.jpg | | |
| ocean.jpg | | |
| google.png, yt.png | | |

## About This Project

Developed as part of my learning journey in web development. The goal was not just to build a responsive website, but to practise structuring pages, building layouts, adding interactivity and bringing an idea to life with fundamental web technologies.

Built with curiosity and a love for exploring India.
