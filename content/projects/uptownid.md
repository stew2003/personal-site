---
title: "UptownID"
tech: "Nuxt, Node.js, MySQL, Docker"
description: "The online store and shoe customizer for a custom-painted sneaker startup I co-founded, built from scratch. We sold hundreds of pairs, and one was worn on stage by Trippie Redd."
order: 6
image:
  src: "/projects/uptownid/about-3.jpg"
  caption: "A finished UptownID design."
links:
  - label: "View the code on GitHub"
    href: "https://github.com/stew2003/uptownid"
  - label: "Instagram"
    href: "https://www.instagram.com/uptownid.co/"
---

UptownID was a custom-painted sneaker company I co-founded in 2019 and ran through 2025. I was the lead developer, and built the whole site from scratch: the storefront, an interactive shoe customizer, checkout, and the admin tools we used to run the business.

We sold hundreds of pairs, one of them was worn on stage by Trippie Redd, and the company was selected for the RISD E-Ship program.

## The customizer

Customers pick a base shoe, click any part of it (the swoosh, the heel, the toe box and so on), and choose a color from a ring of options. The shoe is drawn as layered images over an SVG outline, so each change shows up immediately. Price updates as you go, designs can be saved, and a finished design goes straight to checkout.

## Under the hood

The frontend is a Nuxt app and the backend is an Express API on Node.js with a MySQL database, all run with Docker Compose behind nginx. Payments go through Stripe, and the server works out each order's price from the parts and colors chosen.

Everything on the site can be changed without touching code. An admin dashboard manages the shoes, their clickable parts, the color options, the gallery and the shop, and handles image uploads for each.

## Results

::gallery
![Airbrushing a custom pair.](/projects/uptownid/about-2.jpg)

![Detail of a custom paint job.](/projects/uptownid/about-1.jpg)

::
