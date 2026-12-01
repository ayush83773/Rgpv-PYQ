# RGPV PYQ Portal

A responsive, student-focused academic resource portal for browsing and downloading previous-year question papers. The project organizes study materials by semester, subject, and year so students can find relevant resources quickly.

> This repository currently uses clearly labeled demo PDFs and sample resource data. Demo resources should not be treated as official RGPV question papers.

## What This Project Is

RGPV PYQ Portal is a web-based study resource library created to make academic exam preparation easier. It brings semester-wise subjects and previous-year paper-style resources into a single, clean interface instead of requiring students to search across many separate websites.

Students can search by keyword, choose a semester or subject, narrow results by year, sort papers, and open or download available PDF resources. The project is designed as a practical frontend foundation that can later grow into a larger verified portal with official papers for every RGPV branch and department.

## Features

- Search resources by subject, code, semester, year, or resource type
- Filter the question paper library by semester, subject, year, and sort order
- Browse 8 semesters and 16 subject categories
- View or download PDF demo resources
- Navigate through a responsive desktop and mobile interface
- Explore semester and subject sections with quick library filters

## Built With

- React 19
- Vite
- JavaScript
- CSS
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

### Production Build

```bash
npm run build
```

The optimized build is generated in the `dist` directory.

### Preview the Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
├── components/       Reusable interface components
├── data/             Semester, subject, and paper data
├── sections/         Main page sections
├── App.jsx           Application state and filtering
├── App.css           Application styles
└── main.jsx          React entry point

public/
└── resources/        Demo PDF resources
```

## Future Improvements

- Add verified resources and official question papers
- Expand beyond the current Data Science subject collection
- Add branches and departments
- Add pagination or larger database-backed catalogs
- Add bookmarking and preparation progress tracking

## License

No license has been specified for this project.
