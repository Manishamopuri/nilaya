# Nilaya - E-commerce demo store

Folder structure:

    nilaya-store/
    |-- index.html      (landing page, login page, signup page)
    |-- css/style.css   (all styles, light and dark theme)
    |-- js/app.js       (products, cart, search, auth, routing)
    `-- README.md

## Run
Double-click index.html, or from this folder run:

    python3 -m http.server 8000

then open http://localhost:8000

## Pages (hash routes)
- index.html#home
- index.html#login
- index.html#signup

Accounts and cart are stored in the browser (localStorage). This is a front-end demo with no backend or payments.
