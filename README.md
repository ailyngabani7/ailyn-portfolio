# Ailyn Joy Gabani portfolio (React + Vite)

## Edit the content
- Text, projects, skills and contact details: `src/data.js`
- Portrait: replace `src/assets/photo.jpg` with another image of the same name
- Colors and fonts: the top of `src/styles.css`

## Run it on your computer
You need Node.js 18 or newer (nodejs.org, LTS version). Open a terminal in this folder (the one that contains `package.json`) and run:

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

On Windows PowerShell, if npm is blocked, run this once and try again:
```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Build for deployment
```
npm run build
```
This creates a `dist` folder. That folder is your website.

## Deploy
- **Netlify:** drag the `dist` folder onto app.netlify.com/drop, or connect the repository with build command `npm run build` and publish directory `dist`.
- **Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** push the project to GitHub, then publish the contents of `dist`.
