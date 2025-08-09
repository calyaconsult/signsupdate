# Zodiac Signs Updater Script

This project contains a Node.js script, `updateSigns.js`, that generates and updates daily "horoscope" data in a JSON file named `signs.json`.

## Purpose

The `updateSigns.js` script is designed to:
1.  Read the `signs.json` file from the same directory.
2.  Update the `timestamp` to the current date and time.
3.  Update the `isFor` field with a localized German date string.
4.  For each zodiac sign and category (Liebe, Gesundheit, Beruf), generate a random rating (from 0 to 4).
5.  Update the `rating-text` based on the new rating.
6.  Recalculate the boolean `stars` based on the rating.
7.  Write the updated JSON data back to `signs.json`.

## Usage

To run the script, you need to have Node.js installed.

1.  Make sure you have a `signs.json` file in the same directory as the script. If it doesn't exist, you should create one following the structure below.
2.  Open your terminal or command prompt.
3.  Navigate to the directory containing `updateSigns.js`.
4.  Run the script using the following command:

```bash
node updateSigns.js
```

Upon successful execution, you will see the message: "✅ signs.json successfully updated with current date and random ratings."

## `signs.json` Structure

The script expects `signs.json` to have a specific structure. The script relies on this structure to function correctly.

### Example `signs.json`

```json
{
    "isFor": "Sonntag, 1. Januar 2023",
    "timestamp": "2023-01-01T12:00:00+02:00",
    "payload": {
        "aries": {
            "Liebe": {
                "rating": 3,
                "rating-text": "ausgeglichen",
                "stars": {
                    "SP-aries-L1": true,
                    "SP-aries-L2": true,
                    "SP-aries-L3": true,
                    "SP-aries-L4": false,
                    "SP-aries-L5": false
                }
            },
            "Gesundheit": {
                "rating": 4,
                "rating-text": "gut",
                "stars": {
                    "SP-aries-G1": true,
                    "SP-aries-G2": true,
                    "SP-aries-G3": true,
                    "SP-aries-G4": true,
                    "SP-aries-G5": false
                }
            },
            "Beruf": {
                "rating": 2,
                "rating-text": "mittel",
                "stars": {
                    "SP-aries-B1": true,
                    "SP-aries-B2": true,
                    "SP-aries-B3": false,
                    "SP-aries-B4": false,
                    "SP-aries-B5": false
                }
            }
        },
        "taurus": {
            "Liebe": {
                "rating": 1,
                "rating-text": "schlecht",
                "stars": {
                    "SP-taurus-L1": true,
                    "SP-taurus-L2": false,
                    "SP-taurus-L3": false,
                    "SP-taurus-L4": false,
                    "SP-taurus-L5": false
                }
            },
            "Gesundheit": {
                "rating": 3,
                "rating-text": "ausgeglichen",
                "stars": {
                    "SP-taurus-G1": true,
                    "SP-taurus-G2": true,
                    "SP-taurus-G3": true,
                    "SP-taurus-G4": false,
                    "SP-taurus-G5": false
                }
            },
            "Beruf": {
                "rating": 4,
                "rating-text": "gut",
                "stars": {
                    "SP-taurus-B1": true,
                    "SP-taurus-B2": true,
                    "SP-taurus-B3": true,
                    "SP-taurus-B4": true,
                    "SP-taurus-B5": false
                }
            }
        }
    }
}
```
