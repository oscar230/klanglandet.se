import { chromium } from 'playwright';
import { spawn } from 'child_process';

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    console.log("Starting Vite server...");
    const vite = spawn('npm', ['run', 'start-server']);
    await new Promise((resolve) => setTimeout(resolve, 5000)); // Wait for the server to start

    console.log("Navigating to http://localhost:5173...");
    await page.goto('http://localhost:5173');

    console.log("Checking for broken links...");
    const brokenLinks = [];
    const links = await page.$$eval('img', (imgs) =>
        imgs.map((img) => ({
            src: img.src,
            alt: img.alt,
        }))
    );

    for (const link of links) {
        try {
            const response = await page.goto(link.src);
            if (!response || !response.ok()) {
                brokenLinks.push(link);
            }
        } catch (e) {
            brokenLinks.push(link);
        }
    }

    console.log("Broken Links:", brokenLinks);

    await browser.close();
    vite.kill('SIGTERM'); // Stop the Vite server
})();
