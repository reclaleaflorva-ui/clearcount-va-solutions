# ClearCount — Virtual Assistant & Data Solutions

**Organize. Analyze. Grow.**

ClearCount is a responsive, interactive web application for a Virtual Assistant and Data Solutions practice. It presents core administrative, data management, and document handling capabilities alongside an interactive 3-step client-fit quiz and inquiry form.

---

## Features

- **3-State Theme Switcher**: Cycle seamlessly between Light, Dark, and System appearance modes.
- **Interactive Workspace Preview**: Live daily checklist and structured operations snapshot in the hero section.
- **Service & Process Breakdown**: Clear overview of Data Management & Analysis, Administrative Support, Document Handling, and recurring VA tasks, paired with a 4-step workflow (`Discover`, `Organize`, `Execute`, `Improve`).
- **Toolchain Showcase**: Organized view of supported productivity, spreadsheet, communication, and project management tools.
- **Client-Fit Quiz**: 3-question interactive assessment with progress tracking, validation, personalized service recommendation, and automatic pre-selection in the contact form.
- **Validated Contact Form**: Front-end validation for required fields and email formatting with instant confirmation feedback.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

---

## Local Development

1. **Install dependencies**

   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Type-check and build for production**

   ```bash
   npm run lint
   npm run build
   ```

The production output is generated in `./dist`.

---

## Deploying to GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml` that builds the Vite bundle using `npm install --legacy-peer-deps` and deploys `./dist` to GitHub Pages.

### Setup Steps

1. Push this repository to GitHub with a `main` branch.
2. Open your repository **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push a commit to `main` (or trigger **Deploy ClearCount to GitHub Pages** manually from the **Actions** tab).
5. Once the workflow completes, your live site will be available at:
   `https://<your-github-username>.github.io/<your-repo-name>/`

---

## Contact

- **Email**: [recla.leaflor.va@gmail.com](mailto:recla.leaflor.va@gmail.com)
- **Brand**: ClearCount — Virtual Assistant & Data Solutions
