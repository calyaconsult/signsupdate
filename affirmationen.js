const fs = require('fs');
const path = require('path');

function parseAffirmationen(text) {
    const sections = text.split('###').slice(1);
    const result = {};

    const sectionRegex = /^(.*?)\s*\((.*?)\)/;
    const itemRegex = /\*\*([^*]+)\*\* - \*([^*]+)\*\s*["“](.+)["”]/g;

    for (const section of sections) {
        const sectionHeader = section.split('\n')[0].trim();
        const sectionMatch = sectionRegex.exec(sectionHeader);

        if (!sectionMatch) continue;

        const sectionName = `${sectionMatch[1].trim()} (${sectionMatch[2].trim()})`;
        result[sectionName] = {};

        let itemMatch;
        while ((itemMatch = itemRegex.exec(section)) !== null) {
            const type = itemMatch[1].trim();
            const name = itemMatch[2].trim();
            const description = itemMatch[3].trim();
            result[sectionName][type] = { name, description };
        }
    }

    return result;
}

function main() {
    const filePath = path.join(__dirname, 'affirmationen.txt');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
        const jsonData = parseAffirmationen(data);
        console.log(JSON.stringify(jsonData, null, 2));
    });
}

main();
