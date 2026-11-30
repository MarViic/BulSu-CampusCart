const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app.use("/images", express.static(path.join(__dirname, "images")));

function renderPage(title, content) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
</head>
<body>
    <p><a href="/">Home</a> | <a href="/products">Products</a></p>
    ${content}
</body>
</html>`;
}

app.get("/", (req, res) => {
    res.send(renderPage("BulSU CampusCart", `
        <h1>BulSU CampusCart</h1>
        <p>Welcome to BulSU CampusCart!</p>
    `));
});

const products = [
    {
        name: "Spiral Notebook",
        price: "₱50",
        category: "School Supply",
        image: "/images/notebook.png",
        alt: "Spiral notebook"
    },
    {
        name: "Ballpoint Pen",
        price: "₱15",
        category: "School Supply",
        image: "/images/pen.png",
        alt: "Ballpoint pen"
    },
    {
        name: "ESP32 DevKit",
        price: "₱350",
        category: "Electronic Component",
        image: "/images/esp32.png",
        alt: "ESP32 DevKit board"
    }
];

app.get("/products", (req, res) => {
    const productList = products.map((product) => `
        <section style="margin-bottom: 24px;">
            <h2>${product.name}</h2>
            <img src="${product.image}" alt="${product.alt}" style="width: 150px; height: 150px; object-fit: contain; display: block;">
            <p>Price: ${product.price}</p>
            <p>Category: ${product.category}</p>
        </section>
    `).join("");

    res.send(renderPage("Products | BulSU CampusCart", `
        <h1>Products</h1>
        ${productList}
    `));
});

app.listen(PORT, () => {
    console.log("Shop at http://localhost:" + PORT);
});
