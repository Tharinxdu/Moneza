# Hospitality Supply Co. — Static Website

Pure HTML5 / CSS3 / vanilla JavaScript. No frameworks, no build step.

## Run locally
Just open `index.html` in a browser, or serve the folder:
```
npx serve .
# or
python3 -m http.server 8000
```

## Folder structure
```
.
├── *.html                 # All pages (index, about, products, ...)
├── assets/
│   ├── css/style.css      # Single global stylesheet (sectioned & commented)
│   ├── js/data.js         # Editable site content (company info, products, etc.)
│   ├── js/main.js         # Renders header/footer/sections + behaviour
│   └── images/            # Replace placeholders with real photos
```

## Editing content
Update **`assets/js/data.js`** to change:
- Company name, phone, WhatsApp, email, address, hours
- Navigation, footer links, social URLs
- Product categories, services, why-us, testimonials, FAQs
- Latest arrivals, projects, industries

No HTML edits needed for routine content changes.

## Replacing images
Drop your own files into `assets/images/` using the filenames listed in
`assets/images/README.txt`.

## Customising design
All colors, typography, spacing live in CSS variables at the top of
`assets/css/style.css` under `:root`. Change once, applies everywhere.
