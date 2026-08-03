const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const htmlFiles = [
    'index.html',
    'features/index.html',
    'audio/index.html',
    'screenshots/index.html',
    'releases/index.html',
    'changelog/index.html',
    'support/index.html',
    'faq/index.html',
    'privacy/index.html',
    'terms/index.html',
    'contact/index.html',
    '404.html'
];

let totalErrors = 0;

htmlFiles.forEach(file => {
    const filePath = path.join(rootDir, file);
    if (!fs.existsSync(filePath)) {
        console.error(`MISSING HTML FILE: ${file}`);
        totalErrors++;
        return;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    const fileDir = path.dirname(filePath);

    // Extract hrefs and srcs
    const hrefMatches = [...content.matchAll(/href=["']([^"']+)["']/g)].map(m => m[1]);
    const srcMatches = [...content.matchAll(/src=["']([^"']+)["']/g)].map(m => m[1]);

    const links = [...hrefMatches, ...srcMatches];

    links.forEach(link => {
        if (link.startsWith('#') || link.startsWith('http://') || link.startsWith('https://') || link.startsWith('mailto:') || link.startsWith('tel:')) {
            return; // Skip external / hash / mailto links
        }

        const cleanLink = link.split('#')[0].split('?')[0];
        if (!cleanLink) return;

        const resolvedPath = path.resolve(fileDir, cleanLink);
        if (!fs.existsSync(resolvedPath)) {
            console.error(`BROKEN LINK in ${file}: ${link} -> ${resolvedPath}`);
            totalErrors++;
        }
    });
});

if (totalErrors === 0) {
    console.log("SUCCESS: 100% of internal HTML links, images, CSS/JS resources, and components validate perfectly with ZERO errors!");
} else {
    console.error(`FAILURE: Found ${totalErrors} broken links.`);
    process.exit(1);
}
