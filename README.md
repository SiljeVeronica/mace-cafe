# MACÉ Café – Website & CMS

A responsive website concept for a local café in Molde, Norway.

This independent portfolio project explores how Next.js, React and Sanity CMS can be combined to create a modern, visually engaging website with flexible content management.

## Live Demo

[View website](https://mace-cafe-landing-page.vercel.app)

*Work in progress. Images, menu items and prices may be illustrative placeholders.*

## Features

- Responsive design for desktop and mobile
- Interactive menu with selectable product categories
- Dynamic content retrieved from Sanity CMS
- Editable menu items, prices, images and website text
- Reusable React components
- Support for announcements and seasonal campaigns
- Deployment through Vercel

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and server-side data fetching |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| Tailwind CSS & CSS | Styling and responsive layouts |
| Sanity CMS | Content management |
| GROQ | Querying structured content |
| Git & GitHub | Version control |
| Vercel | Hosting and deployment |

## Content Management

The website uses Sanity as a headless CMS, separating content management from frontend development.

Content models include:

- Menu categories and menu items
- Website text and hero content
- Images and gallery
- Opening hours and contact information
- Announcements and seasonal campaigns

Content is retrieved from Sanity using GROQ queries and rendered through React components.

This allows website content to be updated without making changes to the frontend source code.

## My Contributions

My work on the project includes:

- Customizing the website's visual design, layout and typography
- Developing and refining the interactive menu experience
- Working with React components and TypeScript
- Integrating and testing content retrieved from Sanity CMS
- Adjusting responsive styling and page structure
- Using Git branches and commits to manage development

## Development Process

The project was initially bootstrapped using v0 and subsequently developed and customized in Visual Studio Code.

Development involves a combination of manual coding, documentation, testing and AI-assisted tools, including v0 and Gemini CLI.

A key objective is to gain practical experience with the full development workflow, from frontend implementation and CMS integration to version control and deployment.

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The application currently connects to a Sanity project configured in `lib/sanity.ts`. Access to the corresponding Sanity project is required to manage its content.

## Project Status

**Independent portfolio project – under development.**

This website is an unofficial concept created for learning and portfolio purposes. It has not been commissioned or approved by MACÉ Café.

Images, products, prices and other content are included for demonstration purposes and are subject to replacement or approval before any official use.
