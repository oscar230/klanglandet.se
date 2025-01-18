# Klanglandet Festival 2025
This is the website [klanglandet.se](https://klanglandet.se/) for the festival Klanglandet held during the summer of 2025.

# Develop
Feel free to push a PR with changes if you have any suggestions.
```bash
$ npm install
$ npm run dev
```

### Clean packages
Update and removed unused packages
```bash
$ npx --yes npm-check --update-all
```

### Analyze using Lighthouse
Run these commands at once
```bash
$ npm run dev
$ npx lighthouse http://localhost:5173/
```

## React + Vite template
This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
Currently, two official plugins are available:
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
