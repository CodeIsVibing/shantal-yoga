# Changelog

All notable changes to this project are listed here. Versions follow semantic versioning.

## [1.11.1] - 2026-12-21

### Changed
- Project instructions for Claude Code are split in two: `CLAUDE.md` now holds only the rules that matter in every session (about 2 KB instead of 18 KB), and the technical description moved to the new `TEHNICKI-OPIS.md`, which is opened only for the part being changed. This lowers the context cost of every work session.

### Fixed
- Two contradictions in the project notes: the interface language is Spanish (one rule still said English), and the exercise pack `shantal-templates.zip` is published (one note still said it was not).

## [1.11.0] - 2026-11-15

### Added
- A guided tour ("Guía") on every page: the document page (up to 21 steps, one for every option), the exercises page and the batch page. It opens by itself on the first visit to each page and again with the "Guía" button. The page is dimmed with a highlighted opening around each option and a card that explains it; Back, Next, Esc and the arrow keys work. On phones the card is a sheet at the bottom, or at the top when the option sits in the bottom bar. ?guia=1 in the address always opens it, ?guia=0 never does.
- A close button (X) in the exercise browser, next to "Listo".
- A clear button (X) in every search field: in the exercise browser and on the exercises page.

### Changed
- Picking an exercise found by a search clears the search and shows the whole list again, in the exercise browser and on the exercises page.
- "No matches" now sits right under the search in the exercise browser.

## [1.10.0] - 2026-11-15

### Changed
- Each section button now opens a large exercise browser in place of a small dropdown. Exercises are shown as cards with their photo and their full name, so long names are never cut. Tabs switch between the four sections without closing, and the search in the browser ignores accents and shows how many matches each section has.
- A card can be clicked on and off: on adds the exercise to its section, off takes it out again. The browser stays open, so several exercises can be picked in one go; "Listo", Escape or a click outside closes it.
- Section labels are shorter ("4. Prānāyama") so they fit on one line.

## [1.9.0] - 2026-11-15

### Added
- One dropdown per part of the session (Toma de contacto, Parte dinámica, Āsanas, Prānāyama), each with its own search. The search ignores accents, so "asana" finds ĀSANA and "pranayama" finds Prānāyama. Works with the mouse or the keyboard (arrows, Enter, Escape).
- The outline (Esquema) lets you drag an exercise to a new place. Alt + arrow keys does the same from the keyboard.

### Changed
- An exercise always goes into its own section, and a missing section is added where it belongs in the session order, whatever order exercises are picked in. Section headings are recognised by keyword, so "1. TOMA DE CONTACTO" or "FASE DINÁMICA" count too.
- Every page is light again; the dark surroundings are gone.

### Removed
- The "Todos, Repetidos, Usados una vez" filter on the exercises page.

## [1.8.0] - 2026-11-03

### Added
- shantal-yoga-ejercicios.xlsx: every exercise from the plans, one sheet per year and one column per month, in plan order and colored by section, with the logo and a total per month. Built with tools/yearly_xlsx.py.

## [1.7.0] - 2026-11-03

### Changed
- The whole interface is in Spanish: the editor, the exercises page and the shrink page, including buttons, help texts, messages, progress steps, tooltips and screen reader labels.
- Exercise templates are now called "ejercicios" in the interface ("Gestionar ejercicios", "Añadir un ejercicio…", "Nuevo ejercicio").
- The default file name is "documento.docx", and a converted .odt whose name clashes with a .docx is saved with " (de odt)".

## [1.6.3] - 2026-11-03

### Fixed
- The open list of the templates dropdown is dark with light text in every browser. Before, some browsers showed white text on a white list.
- "Untitled" lines in the outline and "No photos" on template cards are easier to read.

### Changed
- "Manage templates" is a full-width button with an icon.
- The templates dropdown reads "Add an exercise (194)…", short enough that the arrow never covers it.

## [1.6.2] - 2026-11-03

### Changed
- The pages are always dark, in every browser, whatever the computer's light or dark setting. The document page stays white.

## [1.6.1] - 2026-11-03

### Changed
- Templates are listed A to Z inside each section, on the Templates page and in the templates menu. Accents and capital letters do not change the order.

## [1.6.0] - 2026-11-03

### Changed
- The templates are on the website now. Every browser loads them on its own, and when the website's templates file changes it replaces the old templates with the new ones, so all computers have the same set.
- Photos are Large by default: in every template, in new templates and in new exercises.

## [1.5.0] - 2026-11-03

### Changed
- Similar templates are merged into one: 194 templates instead of 350. Pose names match across spellings (bh/b, k/c, doubled letters, accents) but different poses and numbered variants stay apart. Name, photos, size and section come from the newest plans.
- Leftovers are no longer templates: plan titles, the study (ESTUDIO) texts, category labels, caption fragments and the asana catalogue.

### Added
- Import asks what to do when templates already exist: Replace all (with Undo) or Add to my templates.

## [1.4.1] - 2026-11-03

### Fixed
- Removed a Python cache folder (tools/__pycache__) that was committed by mistake, and ignored it from now on.

## [1.4.0] - 2026-11-03

### Added
- Exercise templates page (templates.html): browse, search and filter every exercise from the past plans, edit name, section, photo size and photos (drag to reorder, drop or paste to add), delete with Undo, create new templates, import and export a templates file.
- Templates menu on the Exercise Document page: choosing an exercise adds it, with its photos and size, to the end of its section; a missing section heading is added first.
- Save as PDF (button and Cmd+P): pages laid out like the Word file, with the same page breaks, through the browser's "Save as PDF".
- tools/build.py and tools/extract.py build the templates file from a folder of plans.

## [1.3.0] - 2026-11-01

### Changed
- Shrink documents now saves every file as Word (.docx), whatever the original format.

### Added
- Built-in .odt to .docx conversion: text formatting, headings, bullet and numbered lists, tables (column widths, merged cells, borders), photos at their frame size, SVG and WebP drawn as PNG, text boxes, tabs and line breaks, page breaks, header and footer, page size and margins.
- When an .odt and a .docx in the same list share a name, the converted file is saved as "name (from odt).docx".

## [1.2.0] - 2026-11-01

### Added
- New page "Shrink documents" (batch.html), linked as "Shrink many files": makes many .docx and .odt files smaller, one at a time.
- Each photo is resized to the size it is shown at in the document (200 or 300 dpi); transparent photos stay PNG; photos are only replaced when the result is clearly smaller.
- Progress for the whole batch and for the current file, and a live list of waiting, working, finished and failed files.
- Each finished file is saved right away: into a chosen folder in Chrome and Edge, or downloaded in other browsers. Folders with the originals are refused, so originals are never overwritten.
- Finished files are remembered. After a crash or a closed tab the page continues where it stopped, skips finished files, and skips a file that stopped the page twice.
- Favicon: the rose from the logo, tightly cropped with no background (light in dark browser themes).

## [1.1.0] - 2026-11-01

### Changed
- The app is now called "Shantal Yoga Exercise Document" (was "Photos to Word").
- Everything in the document is centered: logo, title, section headings, exercise names and photo rows, both on the page and in the Word file.
- A new document starts with only the title; everything below it is added by the user. An empty page shows a short hint.
- "New document" is now a clear button next to "Open Word file" in a new File card.
- Exercise controls (photo size, Add photos) float in a small menu above the line, so they never cover the centered name.

### Removed
- The Shortcuts card. The shortcuts still work.

## [1.0.0] - 2026-11-01

First public release of Photos to Word for Shantal Yoga session plans.

### Added
- Edit directly on an A4 page that looks like the finished Word document: title, section headings and exercises with rows of photos.
- The Shantal Yoga logo is always placed at the top right, rebuilt as a transparent PNG from the original document.
- Download as a small .docx file. Every photo is resized to the size it takes up on the page (150 or 300 dpi) and saved as JPG.
- Photos in an exercise are arranged in balanced rows that fill the page width, with Small, Medium and Large sizes.
- Approximate Word page breaks are shown on the page, and the panel shows the page count.
- When an exercise misses the bottom of a page by a little, its photos shrink (down to 60%) so the page is filled instead of leaving a gap.
- Open an existing .docx, both files made here and older session plans, to keep editing it.
- Outline panel, document stats, estimated file size, keyboard shortcuts, drag and drop, paste with Cmd+V, and Undo after deleting.
- Work is saved automatically in the browser (IndexedDB). Works offline; JSZip is bundled in vendor/.
- Light and dark theme, mobile layout and reduced motion support.
