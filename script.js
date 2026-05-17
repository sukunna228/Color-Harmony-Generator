const colorPicker = document.getElementById("colorPicker");
const palette = document.getElementById("palette");
const button = document.getElementById("generateBtn");

button.addEventListener("click", generatePalette);

function generatePalette() {
    const baseColor = colorPicker.value;
    palette.innerHTML = "";

    const colors = [
        baseColor,
        lighten(baseColor, 20),
        lighten(baseColor, 40),
        darken(baseColor, 40)
    ];

    colors.forEach(color => {
        const card = document.createElement("div");
        card.classList.add("color-card");

        card.innerHTML = `
            <div class="color-box" style="background: ${color}"></div>
            <p>${color}</p>
        `;

        palette.appendChild(card);
    });
}

function lighten(hex, amount) {
    let r = Math.min(255, parseInt(hex.substr(1, 2), 16) + amount);
    let g = Math.min(255, parseInt(hex.substr(3, 2), 16) + amount);
    let b = Math.min(255, parseInt(hex.substr(5, 2), 16) + amount);
    return rgbToHex(r, g, b);
}

function darken(hex, amount) {
    let r = Math.max(0, parseInt(hex.substr(1, 2), 16) - amount);
    let g = Math.max(0, parseInt(hex.substr(3, 2), 16) - amount);
    let b = Math.max(0, parseInt(hex.substr(5, 2), 16) - amount);
    return rgbToHex(r, g, b);
}

function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
}

generatePalette();