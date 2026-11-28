window.addEventListener("load", setup);

function setup() {
    const links = document.querySelectorAll("#Categories a");

    for (const link of links) {
        const name = link.textContent.trim();
        const label = document.createElement("span");

        label.className = "fx-spectrum";
        label.setAttribute("aria-hidden", "true");
        link.setAttribute("aria-label", name);

        for (const [index, character] of [...name].entries()) {
            if (character === " ") {
                label.append(" ");
                continue;
            }

            const letter = document.createElement("span");
            letter.textContent = character;
            letter.style.setProperty("--i", String(index));
            label.append(letter);
        }

        link.replaceChildren(label);
    }
}