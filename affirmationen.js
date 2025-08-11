const input = `## Dolor Consectetur

### **12 Amet-Ipsum** (Amet12)

**Adipiscing** - *tempor*
"Lorem ipsum dolor sit amet"

---

**1. Incididunt** - *Labore*
"consectetur adipiscing elit"

### **34 Amet-Ipsum** (Amet34)

**Eiusmod** - *tempor*
"Sed do eiusmod tempor"

**10. Incididunt** - *Labore*
"magna aliqua ut enim"`;
// Split into sections based on headings
const sectionRegex = /^###(.*)/;
const itemRegex = /^\*\*([^*]+)\*\* - \*([^*]+)\*/;
const descrRegex = /^["“](.+)["”]/;
const jsonResult = {};
const finalResult = {};

let sectionMatch;
let itemCounter = 0;
let itemMatch;
let descrMatch;

const lines = input.split('\n').filter(x => (x !== "" && x !== "---"));
// console.log(lines);
lines.forEach(line => {
  if (line.match(sectionRegex)) {
    sectionMatch = sectionRegex.exec(line)[1].trim();
    jsonResult[sectionMatch] = [];
    itemCounter = 0;
  }
  if (line.match(itemRegex) && typeof jsonResult[sectionMatch] !== "undefined") {
    itemMatch = itemRegex.exec(line);
    jsonResult[sectionMatch][itemCounter] = {"type":itemMatch[1]};
    jsonResult[sectionMatch][itemCounter]["name"] = itemMatch[2];
  }
  if (line.match(descrRegex) && typeof jsonResult[sectionMatch] !== "undefined") {
    descrMatch = descrRegex.exec(line);
    jsonResult[sectionMatch][itemCounter]["text"] = descrMatch[1];
    itemCounter++;
  }
});
// console.log(JSON.stringify(jsonResult));
for (let k in jsonResult) {
  // console.log(k);
  finalResult[k] = {};
  jsonResult[k].forEach(obj => {
     finalResult[k][obj["type"]] = { "name": obj["name"], "description": obj["text"]};
  });
};
console.log(JSON.stringify(finalResult));
