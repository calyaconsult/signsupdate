const fs = require('fs');
const path = require('path');

// Function to format date as "dddd, D. MMMM YYYY" (localized German)
function formatDate(date) {
    return new Intl.DateTimeFormat('de-DE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

// Function to format ISO timestamp with +02:00 timezone (CEST-like)
function formatTimestamp(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}+02:00`;
}

// Map rating to German text
function getRatingText(rating) {
    switch (rating) {
        case 0: return 'sehr schlecht';
        case 1: return 'schlecht';
        case 2: return 'mittel';
        case 3: return 'ausgeglichen';
        case 4: return 'gut';
        default: return 'unbekannt';
    }
}

// Update stars based on rating (true up to rating, false after)
function getStars(signKey, category, rating) {
    const prefix = `SP-${signKey}-${category.charAt(0).toUpperCase()}`;
    const stars = {};
    for (let i = 1; i <= 5; i++) {
        stars[`${prefix}${i}`] = i <= rating;
    }
    return stars;
}

// Main function
function updateSignsFile() {
    const filePath = path.join(__dirname, 'signs.json');

    // Read the file
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }

        try {
            const jsonData = JSON.parse(data);
            const now = new Date();

            // Update top-level fields
            jsonData.isFor = formatDate(now);
            jsonData.timestamp = formatTimestamp(now);

            // Loop through each zodiac sign
            for (const signKey in jsonData.payload) {
                if (!jsonData.payload.hasOwnProperty(signKey)) continue;

                const sign = jsonData.payload[signKey];

                // Loop through each category (Liebe, Gesundheit, Beruf)
                for (const category in sign) {
                    if (!sign.hasOwnProperty(category)) continue;

                    // Generate random rating between 0 and 4
                    const newRating = Math.floor(Math.random() * 5); // 0 to 4

                    // Update rating and text
                    sign[category].rating = newRating;
                    sign[category]['rating-text'] = getRatingText(newRating);

                    // Recalculate stars
                    sign[category].stars = getStars(signKey, category, newRating);
                }
            }

            // Write updated data back to file
            fs.writeFile(filePath, JSON.stringify(jsonData, null, 4), 'utf8', (err) => {
                if (err) {
                    console.error('Error writing file:', err);
                } else {
                    console.log('✅ signs.json successfully updated with current date and random ratings.');
                }
            });

        } catch (parseErr) {
            console.error('Error parsing JSON:', parseErr);
        }
    });
}

// Run the update
updateSignsFile();
