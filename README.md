# Zfalcon

Responsive React and Tailwind site with Home, About, Stack, Projects, and Contact pages. Routing uses React Router.

## Project structure

```text
src/
├── components/  # Shared UI used across pages
├── data/        # Content used by page and shared components
├── pages/       # Route-level page modules
├── App.jsx      # Route definitions and app shell
├── index.css    # Tailwind imports and global styles
└── main.jsx     # BrowserRouter and React entry point
public/assets/   # Images used by the pages
```

## Run locally

```sh
npm install
npm run dev
```

To enable the contact form, copy `.env.example` to `.env.local` and set `VITE_CONTACT_EMAIL` to the address that should receive messages. The form opens the visitor's email app with the message filled in.

## Build

```sh
npm run build
```
# fzalcon
# fzalcon
