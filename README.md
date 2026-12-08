# Bookify

A simple static ticket-booking website (HTML, CSS and JavaScript). No build step or
server is required.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
Bookify Project/
├── index.html                 # Home page (event list, search, category filter)
├── pages/
│   ├── bookings.html          # My Bookings
│   ├── about.html             # About Us
│   ├── contact.html           # Contact
│   └── login.html             # Login
├── css/
│   ├── home.css               # styles for index.html
│   ├── bookings.css           # styles for pages/bookings.html
│   ├── about.css              # styles for pages/about.html
│   ├── contact.css            # styles for pages/contact.html
│   └── login.css              # styles for pages/login.html
├── js/
│   ├── main.js                # search + category filtering on the home page
│   └── social.js              # social media links on the About page
└── images/
    ├── movies/                # Action, Comedy, Drama, Fantasy, Horror posters
    ├── shows/                 # Circus, Concert, Dolphin, Stand-up Comedy posters
    ├── icons/                 # favicons and the Contact page image
    └── social/                # Facebook, YouTube, Instagram, X, WhatsApp icons
```

## Notes

- Image and stylesheet paths are relative, so the folder can be opened directly
  from disk or hosted as-is.
- The site uses Font Awesome 5.15.4 from a CDN on the home and About pages.
- Social icons on the About page open in a new tab via `js/social.js`.
