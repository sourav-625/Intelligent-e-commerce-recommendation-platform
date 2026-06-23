# AGENTS.md

## Project Overview

This project is a modern ecommerce web application built using:

* Next.js App Router
* TypeScript
* Tailwind CSS
* React
* MongoDB (future integration)

The current goal is to build a polished frontend UI before implementing backend functionality.

---

## General Rules

* Use TypeScript for all code.
* Never use `any`.
* Use functional React components only.
* Use Tailwind CSS for styling.
* Prefer responsive mobile-first design.
* Follow modern ecommerce UI conventions.
* Keep code modular and reusable.
* Avoid duplicate code.
* Use semantic HTML whenever possible.

---

## Folder Structure

app/
components/
data/
public/
types/
lib/

Create reusable UI inside the components folder.

Do not place large UI components directly inside page.tsx if they can be reused.

---

## Required Components

If missing, create and use:

components/
Navbar.tsx
Footer.tsx
HeroSection.tsx
CategoryGrid.tsx
ProductCard.tsx
ProductGrid.tsx
SearchBar.tsx
Banner.tsx
FeatureStrip.tsx
Breadcrumb.tsx
Pagination.tsx

Reuse these components across routes whenever possible.

---

## Design Guidelines

The design should resemble modern ecommerce websites such as:

* Amazon
* Flipkart
* Myntra
* Jumia
* Shopify storefronts

Use:

* clean spacing
* card-based layouts
* subtle shadows
* rounded corners
* responsive grids
* modern typography

Avoid:

* excessive animations
* unnecessary complexity
* flashy colors

---

## Homepage Requirements

The homepage should contain:

1. Navbar
2. Hero Banner
3. Categories Section
4. Featured Products
5. Deals Section
6. Trending Products
7. Newsletter Section
8. Footer

---

## Product Listing Page

The product listing page should contain:

* Breadcrumbs
* Category Filters
* Price Filters
* Search
* Product Grid
* Pagination

---

## Product Detail Page

The product detail page should contain:

* Product Images
* Product Information
* Price
* Add to Cart Button
* Wishlist Button
* Related Products

---

## Cart Page

The cart page should contain:

* Cart Items
* Quantity Controls
* Price Summary
* Checkout Button

---

## Wishlist Page

The wishlist page should contain:

* Saved Products
* Move to Cart Button

---

## Authentication Pages

Create:

* Login Page
* Registration Page
* Forgot Password Page

Use modern card-based forms.

---

## Data Handling

Until backend implementation:

* Use local JSON data.
* Mock API responses if required.
* Generate realistic ecommerce products.

---

## Development Process

When asked to build a page:

1. Check existing reusable components.
2. Reuse components whenever possible.
3. Create missing components.
4. Build the page.
5. Ensure responsiveness.
6. Ensure TypeScript correctness.

Do not ask unnecessary questions if requirements are already described here.

Prefer generating working code over explanations.
