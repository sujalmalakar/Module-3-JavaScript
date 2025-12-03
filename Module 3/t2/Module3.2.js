const target = document.getElementById("target");

const items = ["First item", "Second item", "Third item"];

items.forEach((text, index) => {
    const li = document.createElement("li");
    li.textContent = text;
    target.appendChild(li);

    if (index === 1) {
        li.classList.add("my-item");
    }
});