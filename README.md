# Mahalakshmi - React Portfolio (Beginner Friendly)

This project uses only:
- HTML (`index.html`)
- CSS (`src/style.css`) - normal CSS, no Tailwind
- React.js (`src/App.jsx`)
- Vite (to run the React development server)

The original dark purple / blue background theme, profile image, project images and project links have been retained. An Internship Experience section has been added for the ongoing Data Science & Machine Learning internship at Vebbox Software Solution Pvt. Limited.

## 1. Install Node.js
Install the LTS version of Node.js from https://nodejs.org/ if it is not already installed.

## 2. Open the project
1. Extract this ZIP file.
2. Open the `mahalakshmi-react-portfolio` folder in VS Code.
3. Open Terminal -> New Terminal.

## 3. Install packages
Run this command once:
```bash
npm install
```

## 4. Start the website
```bash
npm run dev
```
Open the local address shown in the terminal (usually http://localhost:5173).

## 5. Build the final website
```bash
npm run build
```
The production website files will be created in the `dist` folder.

## Folder structure
```text
mahalakshmi-react-portfolio/
|-- index.html             # Main HTML page
|-- package.json           # Project dependencies and commands
|-- public/                # Images and resume PDF
|   |-- M@H@.jpeg
|   |-- Economic intelligence.png
|   |-- mental health.png
|   |-- customer retension.png
|   |-- business revenue.png
|   |-- resume_1.pdf
|-- src/
    |-- main.jsx           # Starts the React application
    |-- App.jsx            # Portfolio sections and content
    |-- style.css          # All normal CSS styles
```

## How to edit the portfolio

### Change your name or introduction
Open `src/App.jsx` and search for `MAHALAKSHMI` or the introduction text.

### Change a skill
Find `skillGroups` near the top of `src/App.jsx`. Add or remove a skill inside the relevant list.

### Change project information
Find `const projects` near the top of `src/App.jsx`. Update the project title, problem, solution, technologies, GitHub link or demo link.

### Change a project image
Put the new image inside the `public` folder. Then update the matching `image` value, for example:
```js
image: "/my-project-image.png"
```

### Change colours or layout
Open `src/style.css`. The main colours are at the top inside `:root`:
```css
--bg: #050816;
--blue: #3b82f6;
--purple: #a78bfa;
--gold: #d4af37;
```
The background gradient is in the `body` CSS rule.

## Important
- Keep image and PDF filenames exactly the same unless you also update their paths in `src/App.jsx`.
- This is a React + Vite project, not Next.js.
- TypeScript and Tailwind CSS are not used.


### Update internship information
Open `src/App.jsx` and find the `INTERNSHIP EXPERIENCE` section. Update the company, role, duration, responsibilities and technologies when your internship details change. Keep the status as **Ongoing** until the internship is completed.
