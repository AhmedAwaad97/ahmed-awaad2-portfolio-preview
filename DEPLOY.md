# Deploying and maintaining the portfolio

This is a plain static site: HTML, CSS and one JavaScript file. There is no build step and no package manager. It works on GitHub Pages as it is.

## What is in this folder

```
index.html                    Home page: hero, about, experience, projects, skills, certifications, contact
css/site.css                  All styles
js/site.js                    Menu, counters, project filter, certificate viewer, video list, contact form
projects/                     One case-study page per public Power BI file
data/videos.json              Video list. Empty for now, so the Videos section stays hidden
assets/files/                 CV (latest), DipIFR and Efham certificates, Pioneers Hub diploma, SDAIA and Iyak certificate images
assets/images/                Profile photo (ahmed-awaad-portrait.jpg), social preview image (og-card.png), and Power BI screenshots in projects/
*.pbix                        The four public Power BI files, at the root with the same names as in the repository
favicon.svg, robots.txt, sitemap.xml
README.md                     Public GitHub README, updated to match the site
```

The four .pbix files in this folder are identical copies of the files already in the repository root. The case-study pages link to them at their current raw.githubusercontent.com addresses, so keep them at the root with the same names.

## Review it locally first

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than double-clicking `index.html`, because the video list loads a JSON file, which browsers block from `file://` pages.

Check these before you publish:

1. The hero, About and Experience read correctly in English, "7+ years" appears where intended, and the portrait shows at the top of the home page, beside the introduction.
2. Each certificate link opens in the viewer. Press Escape to close it.
3. Resize the window to about 390 px wide. The menu should open and close, and every section should stack in one column.
4. Keyboard only: Tab through the page. Every control should show a focus ring.

## Publish to GitHub Pages (after your approval)

The site is served from the `main` branch root, so replacing the files on `main` publishes them. To review before that, use a branch:

1. Create a branch, for example `portfolio-redesign`.
2. Copy the contents of this folder over the repository files, keeping the existing .pbix files at the root.
3. Commit and open a pull request. Review the preview in the local server or on the branch.
4. Merge the pull request when you approve.

GitHub Pages can take a few minutes to show the new CV. If the old file still appears, use a private window or wait.

LinkedIn caches link previews for a while. After publishing, paste the portfolio URL into the LinkedIn Post Inspector to refresh the card.

## Files approved for removal

You approved removing these two files from the repository. Nothing in this folder refers to either one, and the site does not use either one.

- `project-bolt-sb1-jt1lvdba.zip`: an export of an earlier generated React and Tailwind site, with a `dist` build folder.
- `website`: a one-byte file containing only a line break.

Neither file is included in this folder, and neither has been removed from the repository. To remove them, delete them in the GitHub web interface, or run these commands in a local clone on the branch you are using:

```
git rm "project-bolt-sb1-jt1lvdba.zip" website
git commit -m "Remove unused files"
```

## Adding a new Power BI project

1. Copy the new .pbix file into the repository root, with the same naming pattern as the others.
2. Duplicate `projects/car-sales-dashboard.html`. Change the title, description, facts table, measures and download link.
3. In `index.html`, copy one `<li class="project" data-category="...">` block in the Projects section. Point its links at the new page and set `data-category` to an existing filter value (`financial-reporting` or `sales-analysis`), or add a new filter button.
4. Add the new page to `sitemap.xml`.

## Adding a certificate

1. Put the PDF or image (PNG or JPG) in `assets/files/`. Keep the original file unchanged.
2. Copy one `<li class="cert">` block in the Certifications section. Set the title, issuer, date and file link. Keep the `data-viewer` attribute so the certificate opens in the viewer.
3. For a certificate without a file, leave out the link and the `data-viewer` attribute, and keep the entry as text only.

## Adding videos

Edit `data/videos.json`. Each entry takes a title, an optional summary and a YouTube video ID. The Videos section appears automatically once the list has at least one entry:

```json
[
  {
    "title": "Building a shortage and surplus report in Power BI",
    "summary": "A walkthrough of the report structure and the main measures.",
    "youtubeId": "VIDEO_ID_HERE"
  }
]
```

Only add videos you have published. The section stays hidden while the list is empty.

## Replacing the profile photo

The photo is `assets/images/ahmed-awaad-portrait.jpg`, cropped to 4:5 and shown at the top of the home page, beside the introduction. To replace it, save the new photo with the same file name at the same 4:5 proportions, and keep the alt text in `index.html` accurate.

## Replacing a Power BI screenshot

The screenshots are in `assets/images/projects/`, one JPG per page shown. Each file is 1800 px wide and came from a PDF export of the report in Power BI Desktop:

- `car-sales-dashboard.jpg`: Car Sales, main page
- `sales-performance-dashboard.jpg`: Sales Performance, the only page
- `income-statement-report.jpg`: Income Statement, the only page
- `sales-profit-dashboard.jpg`: Sales & Profit, sales page
- `sales-profit-profit-page.jpg`: Sales & Profit, profit page (shown on its case study only)

The Shortage and Surplus row has no screenshot, because it is confidential.

To replace a screenshot, save the new image with the same file name in the same folder. The home page and the case-study page both use that file, so one replacement updates both. Keep the files under about 400 KB each.

To add a page, copy one `<img class="shot" ...>` element from a case-study page, change the path to the new file, and write alt text that describes what the image shows. Use only figures that are visible in it. Check the result at 1440 px and 390 px.
