let cats = [
    "tabby",
    "lulu",
    "kitty",
    "minnow"
];

let catIndex = 0;
const output = document.getElementById("output");

output.textContent = cats[catIndex]; // show the first cat on load

function nextCat() {
    catIndex++;
    if (catIndex == 4) {
    catIndex = 0;
}
    output.textContent = cats[catIndex];
}

function prevCat() {
    catIndex--;
    if (catIndex == -1) {
        catIndex = 3;
    }
    output.textContent = cats[catIndex];
}
