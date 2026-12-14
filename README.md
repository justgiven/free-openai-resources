# Free OpenAI Resources

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Free OpenAI Resources is a small website for finding official OpenAI tools, learning materials, and code examples. Search the directory, save useful links in your browser, or copy a starter prompt. The site runs without an API key, a backend, or installed dependencies.

## Built with

- **JavaScript**: search, category filters, saved resources, and prompt copying
- **HTML and CSS**: the page structure, responsive layout, and keyboard focus styles
- **Local storage**: remembers saved resources in the same browser

## Features

- Search resource titles, descriptions, labels, and categories.
- Filter resources by **Use**, **Learn**, **Build**, or **Support**.
- Save links and switch to **Saved only** to find them again.
- Copy starter prompts for learning, planning, and debugging.
- Use the directory on desktop or mobile, with labeled controls and live result announcements.
- Browse without accounts, analytics, or tracking scripts.

If browser storage is unavailable, saved resources last for the current page session. If automatic copying is unavailable, the prompt is selected for manual copying.

## How it's built

| File | Role |
|---|---|
| `index.html` | Page structure, search controls, starter prompts, and project information. |
| `styles.css` | Colors, typography, responsive cards, and keyboard focus styles. |
| `resources.js` | Resource titles, categories, links, descriptions, and labels. |
| `app.js` | Filters resources, manages bookmarks, and copies prompts. |
| `package.json` | Optional commands for the local server and JavaScript syntax checks. |
| `LICENSE` | MIT license for using, modifying, and sharing the project. |

The browser loads the resource list as a JavaScript module and creates the cards using `textContent`. Bookmarks stay in the browser; the project has no server that receives them.

To add a resource, edit `resources.js` and provide its `title`, `category`, `url`, `description`, and `label`. Use official HTTPS links and explain any usage costs.

## Future improvements

- Add more verified learning resources and starter prompts.
- Add an option to export and import saved resources.

These are ideas for future versions, not features currently included.

## Getting started

1. Download this repository using **Code → Download ZIP** and unzip it, or clone it:

   ```sh
   git clone https://github.com/justgiven/free-openai-resources.git
   cd free-openai-resources
   ```

2. Open the folder in Visual Studio Code using **File → Open Folder**.
3. With Python 3 installed, open **Terminal → New Terminal** and run:

   ```sh
   python3 -m http.server 8000
   ```

4. Open [localhost:8000](http://localhost:8000) in your browser.

Serve the project over HTTP rather than opening `index.html` directly, because it uses JavaScript modules. Refresh the browser after editing a file.

### Checking changes

With Node.js installed, run:

```sh
npm run check
```

This checks JavaScript syntax. Also check search, category filters, saved-only mode, bookmark persistence after refresh, empty results, prompt copying, keyboard navigation, and the layout on a narrow screen.

### Hosting

The project works with static hosting. For GitHub Pages, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Making the repository public does not automatically enable GitHub Pages.

## What “free” means

The website code is free to use under the MIT license. The directory links to public learning materials, source code, and ChatGPT’s free plan. It does not provide API credits, shared keys, unlimited model access, or a chat backend. Running API examples may cost money; check current provider terms and availability.

Official starting points, reviewed on 14 December 2026:

- [ChatGPT plans](https://chatgpt.com/pricing/)
- [Developer documentation](https://developers.openai.com/)
- [OpenAI Cookbook](https://github.com/openai/openai-cookbook)
- [OpenAI Academy](https://academy.openai.com/)

## Contributing

Everyone is welcome to suggest improvements through issues and pull requests. Include a short explanation, source links for resource updates, and how you checked any behavior changes. Never submit API keys, passwords, or personal data.

## License

[MIT](LICENSE). Linked resources and projects retain their own licenses and terms.

This independent community project is not affiliated with or endorsed by OpenAI. OpenAI and ChatGPT are trademarks of their respective owner.
