# CV App

Write a CV in your browser, see it as you type, and save it as a PDF. Built with React and Vite. There is no server: your CV stays in your own browser.

## Features

- Live A4 preview
- Any number of jobs, schools, projects, skill groups and languages, which you can reorder or remove (with undo)
- Twelve designs and five colours. **Change design** shows your own CV in each one
- Automatic saving in the browser
- **Download PDF** opens the print dialog. Choose "Save as PDF" there, and turn off "Headers and footers" if they appear
- **Save a copy** and **Open a copy** move a CV between browsers or devices as a JSON file

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the tests in watch mode (`npm test -- --run` for a single run) |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build |

## Code layout

- `src/cv/schema.js`: sections, fields, layouts and colours. The editor is generated from this file
- `src/cv/model.js`: cleaning, validating and formatting CV data
- `src/cv/useCv.js`: state, undo and saving
- `src/components/`: the editor, toolbar and CV sheet
- `src/styles/`: `app.css` (interface), `sheet.css` (the CV), `designs.css` (the twelve designs), `print.css` (PDF output)

To add a field, add it to `schema.js`, then show it in `src/components/CvSheet.jsx`. To add a design, add it to `TEMPLATES` in `schema.js`, then style it in `designs.css`.
