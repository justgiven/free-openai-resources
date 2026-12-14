# Free OpenAI Resources

An independent, accessible resource directory with search, category filters, browser-local bookmarks, and copyable starter prompts. Built with HTML, CSS, and vanilla JavaScript. No build step, dependencies, API keys, or backend required.

## Run locally

Requires Python 3 for the development server. From this folder:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Serve over HTTP rather than opening `index.html` directly, because the application uses JavaScript modules. In Visual Studio Code, choose **File → Open Folder** and select this repository. Open **Terminal → New Terminal** to run the command.

## Features

- Search titles, descriptions, labels, and categories.
- Filter by Use, Learn, Build, or Support.
- Save resources locally and show only saved items. If storage is unavailable, bookmarks last for the current page session.
- Copy three editable starter prompts, with a manual selection fallback.
- Responsive layout, labeled form controls, visible keyboard focus, and live result announcements.
- No analytics or tracking scripts.

## Edit the directory

Edit `resources.js`. Each entry has `title`, `category`, `url`, `description`, and `label`. Use official HTTPS links, explain costs clearly, and verify claims before submitting changes. Page structure is in `index.html`, styling in `styles.css`, and interactions in `app.js`.

## Checks

With Node.js installed, run `npm run check` for JavaScript syntax validation. Manually check search, category filters, saved-only mode, bookmark persistence after refresh, empty results, prompt copying, keyboard navigation, and narrow-screen layout.

## Hosting

Publish these static files with any static host. On GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub Pages hosting is separate from making this repository public.

## What “free” means

This website and its code are free to use under the MIT license. It links to public learning materials, source code, and ChatGPT’s free plan. It does not supply free API credits, shared keys, unlimited access, or a chat backend. Running API examples may cost money. Check current provider terms and availability.

Official starting points (reviewed 14 December 2026):

- [ChatGPT plans](https://chatgpt.com/pricing/)
- [Developer documentation](https://developers.openai.com/)
- [OpenAI Cookbook](https://github.com/openai/openai-cookbook)
- [OpenAI Academy](https://academy.openai.com/)

## Contributing

Everyone is welcome to propose improvements through issues and pull requests. Include a short explanation, source links for resource updates, and how you checked any behavior changes. Never submit API keys, passwords, or personal data.

## License and affiliation

MIT; see [LICENSE](LICENSE). Resource sites and linked projects retain their own licenses and terms. This community project is not affiliated with or endorsed by OpenAI. OpenAI and ChatGPT are trademarks of their respective owner.
