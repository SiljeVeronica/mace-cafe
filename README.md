# MACÉ Café – Website & CMS

A responsive website concept for a local café in Molde, Norway.

The project explores how modern web technologies can be combined
with a headless CMS to create a visually engaging website with
flexible and easy-to-manage content.

## Live Demo

https://mace-cafe-landing-page.vercel.app

## Features

- Responsive design for desktop and mobile
- Dynamic menu with product categories
- Content management through Sanity Studio
- Editable text, images and menu items
- Reusable React components
- Component-based frontend architecture
- Continuous deployment through Vercel

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Web application framework |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive design |
| Sanity CMS | Content management and structured data |
| GROQ | Querying content from Sanity |
| Git & GitHub | Version control |
| Vercel | Hosting and deployment |

## Content Management

The website uses Sanity as a headless CMS, separating content
management from the frontend application.

The goal is to allow café staff to manage website content
without modifying the source code.

Content models include:

- Menu categories and items
- Images
- Hero section
- About section
- Opening hours and visitor information
- Gallery

Structured content is retrieved from Sanity and displayed
through reusable frontend components.

## Development Process

This project was initiated independently to gain practical
experience with modern web development, CMS integration,
responsive design and deployment.

The project was initially bootstrapped using v0 and further
developed in VS Code, with a focus on frontend development,
CMS integration and structured content management.

AI-assisted tools such as v0 and Gemini CLI are used alongside
documentation, manual code adjustments and testing throughout
the development process.

## Getting Started

Install dependencies:

```bash
npm install
```

Configure the required Sanity environment variables locally.

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Status

This is an independent portfolio project currently under
development. It is a website concept and is not an official
website commissioned by MACÉ Café.