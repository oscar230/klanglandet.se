# Klanglandet Festival 2025
This is the website [klanglandet.se](https://klanglandet.se/) for the festival Klanglandet held during the summer of 2025.

# Develop
Feel free to push a PR with changes if you have any suggestions.
```bash
$ npm install
$ npm run dev
```

### Check for broken links
Install `libevent-2.1-7`, for debian use `# apt install libevent-2.1-7`.
```bash
$ npx playwright install
$ npm run check-links
```

## React + Vite template
This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
Currently, two official plugins are available:
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh