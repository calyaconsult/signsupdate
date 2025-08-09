const fs = require('fs');
const path = require('path');

/**
 * Formats a date object into a localized German string (e.g., "Montag, 1. Januar 2023").
 * @param {Date} date - The date object to format.
 * @returns {string} The formatted date string.
 */
function formatDate(date) {
    return new Intl.DateTimeFormat('de-DE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

/**
 * Formats a date object into an ISO-like timestamp string with a +02:00 timezone offset.
 * @param {Date} date - The date object to format.
 * @returns {string} The formatted timestamp string (e.g., "2023-01-01T12:00:00+02:00").
 */
function formatTimestamp(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}+02:00`;
}

/**
 * Maps a numerical rating to a German descriptive string.
 * @param {number} rating - The numerical rating (0-4).
 * @returns {string} The German text for the rating.
 */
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

/**
 * Generates an object representing the star rating for a given category.
 * The star keys are generated based on the sign, category, and star number (1-5).
 * The values are boolean, indicating whether the star is "filled" or not.
 * @param {string} signKey - The key for the zodiac sign (e.g., "aries").
 * @param {string} category - The category name (e.g., "Liebe").
 * @param {number} rating - The numerical rating (0-4), which determines how many stars are true.
 * @returns {Object.<string, boolean>} An object with star keys and boolean values.
 */
function getStars(signKey, category, rating) {
    const prefix = `SP-${signKey}-${category.charAt(0).toUpperCase()}`;
    const stars = {};
    for (let i = 1; i <= 5; i++) {
        stars[`${prefix}${i}`] = i <= rating;
    }
    return stars;
}

/**
 * The main function to update the signs.json file.
 * It reads the file, updates the timestamp and all zodiac sign ratings,
 * and writes the modified data back to the file.
 */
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
