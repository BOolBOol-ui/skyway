# SkyWay — Flight Booking Landing Page

A responsive flight-booking landing page built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Features

- Sticky navigation bar that changes style on scroll, with a mobile hamburger menu
- Hero section with rotating Unsplash background images
- Flight search form (from, to, departure, return, passengers, cabin class) with validation and a minimum-date rule on the return field
- Destination cards by country: clicking a card swaps the hero background and title
- Flight results rendered dynamically after a search
- Booking modal with a form, closable with the Escape key or a backdrop click
- Offers and contact sections
- Responsive layout with three breakpoints

## Tech

- HTML5
- CSS3: custom properties, flexbox/grid, media queries
- Vanilla JavaScript (ES6+)

## Run locally

Open index.html in a browser. There is nothing to install or build.

## Project structure

index.html — page markup: navbar, hero, search form, destinations, results, offers, contact, modal
style.css — styling, custom properties and responsive rules
script.js — background rotation, search validation, flight rendering, booking modal

## Notes

Flight results are generated client-side for demonstration purposes; the project does not call a real flight API.

## Live demo

https://BOolbOol-ui.github.io/skyway/

## Author

Bola Wageh — https://github.com/BOolbOol-ui
    
