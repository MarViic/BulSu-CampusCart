
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

const pageStyles = `
    <style>
        * {
            box-sizing: border-box;
        }

        :root {
            color-scheme: light;
        }

        body {
            margin: 0;
            background: #f5f7fa;
            color: #24344a;
            font-family: Arial, Helvetica, sans-serif;
            line-height: 1.6;
        }

        header {
            background: #ffffff;
            border-bottom: 1px solid #e5eaf0;
            padding: 16px 24px;
        }

        .header-content {
            align-items: center;
            display: flex;
            justify-content: space-between;
            margin: 0 auto;
            max-width: 1080px;
        }

        .brand {
            align-items: center;
            color: #142d4e;
            display: inline-flex;
            font-size: 1.15rem;
            font-weight: bold;
            gap: 10px;
            text-decoration: none;
        }

        .brand-mark {
            align-items: center;
            background: #173b66;
            border-radius: 10px;
            color: #ffffff;
            display: inline-flex;
            height: 36px;
            justify-content: center;
            width: 36px;
        }

        nav a {
            border-radius: 6px;
            color: #53647a;
            font-size: 0.95rem;
            margin-left: 8px;
            padding: 8px 12px;
            text-decoration: none;
        }

        nav a:hover {
            background: #eef3f8;
            color: #173b66;
        }

        main {
            margin: 52px auto 72px;
            max-width: 1080px;
            padding: 0 28px;
        }

        h1,
        h2,
        p {
            margin-top: 0;
        }

        h1 {
            color: #142d4e;
            font-size: clamp(2rem, 4vw, 3rem);
            letter-spacing: -0.04em;
            line-height: 1.15;
        }

        .hero {
            align-items: center;
            background: linear-gradient(120deg, #102d50, #1d5278);
            border-radius: 18px;
            color: #ffffff;
            display: grid;
            gap: 36px;
            grid-template-columns: 1.2fr 0.8fr;
            min-height: 330px;
            overflow: hidden;
            padding: 52px;
            position: relative;
        }

        .hero::after {
            background: rgba(255, 255, 255, 0.06);
            border-radius: 50%;
            content: "";
            height: 390px;
            position: absolute;
            right: -100px;
            top: -190px;
            width: 390px;
        }

        .hero-copy,
        .hero-art {
            position: relative;
            z-index: 1;
        }

        .eyebrow {
            color: #f2c879;
            font-size: 0.78rem;
            font-weight: bold;
            letter-spacing: 0.14em;
            margin-bottom: 14px;
            text-transform: uppercase;
        }

        .hero h1 {
            color: #ffffff;
            max-width: 540px;
            margin-bottom: 16px;
        }

        .hero-copy > p:not(.eyebrow) {
            color: #dce8f3;
            font-size: 1.05rem;
            margin-bottom: 26px;
            max-width: 480px;
        }

        .primary-link {
            background: #f2c879;
            border-radius: 7px;
            color: #17324f;
            display: inline-block;
            font-weight: bold;
            padding: 11px 18px;
            text-decoration: none;
            transition: background 150ms ease, transform 150ms ease;
        }

        .primary-link:hover {
            background: #ffda92;
            transform: translateY(-1px);
        }

        .hero-art {
            align-items: center;
            background: rgba(255, 255, 255, 0.11);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 18px;
            display: flex;
            justify-content: center;
            min-height: 220px;
        }

        .hero-art svg {
            height: 180px;
            max-width: 100%;
            width: 220px;
        }

        .page-heading {
            margin-bottom: 30px;
        }

        .page-heading h1 {
            font-size: clamp(2rem, 4vw, 2.5rem);
            margin-bottom: 8px;
        }

        .page-heading p {
            color: #66758a;
            margin-bottom: 0;
        }

        .product-list {
            display: grid;
            gap: 22px;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .product-card {
            background: #ffffff;
            border: 1px solid #e5eaf0;
            border-radius: 12px;
            box-shadow: 0 5px 18px rgba(20, 45, 78, 0.04);
            min-width: 0;
            overflow: hidden;
            transition: box-shadow 180ms ease, transform 180ms ease;
        }

        .product-card:hover {
            box-shadow: 0 12px 26px rgba(20, 45, 78, 0.1);
            transform: translateY(-3px);
        }

        .product-image {
            align-items: center;
            display: flex;
            height: 210px;
            justify-content: center;
        }

        .product-image svg {
            height: 150px;
            max-width: 82%;
            width: 190px;
        }

        .image-shirt {
            background: #eef3f8;
        }

        .image-notebook {
            background: #f7f3e9;
        }

        .image-bottle {
            background: #edf5f2;
        }

        .product-details {
            padding: 20px;
        }

        .product-card h2 {
            color: #193653;
            font-size: 1.05rem;
            margin-bottom: 4px;
        }

        .product-card p {
            color: #6a788b;
            font-size: 0.9rem;
            margin-bottom: 14px;
        }

        .price {
            color: #173b66;
            font-size: 1.05rem;
            font-weight: bold;
        }

        @media (max-width: 760px) {
            .hero {
                gap: 24px;
                grid-template-columns: 1fr;
                padding: 38px;
            }

            .hero-art {
                min-height: 170px;
            }

            .hero-art svg {
                height: 140px;
            }

            .product-list {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media (max-width: 480px) {
            header {
                padding: 14px 18px;
            }

            .header-content {
                align-items: flex-start;
                flex-direction: column;
                gap: 12px;
            }

            nav a {
                margin-left: 0;
                margin-right: 6px;
                padding-left: 8px;
                padding-right: 8px;
            }

            main {
                margin: 28px auto 48px;
                padding: 0 18px;
            }

            .hero {
                border-radius: 12px;
                padding: 30px 24px;
            }

            .hero-art {
                display: none;
            }

            .product-list {
                grid-template-columns: 1fr;
            }

            .product-image {
                height: 190px;
            }
        }
    </style>
`;

function renderPage(title, content) {
    return `
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${title}</title>
                ${pageStyles}
            </head>
            <body>
                <header>
                    <div class="header-content">
                        <a class="brand" href="/">
                            <span class="brand-mark" aria-hidden="true">B</span>
                            <span>BulSU CampusCart</span>
                        </a>
                        <nav aria-label="Main navigation">
                            <a href="/">Home</a>
                            <a href="/products">Products</a>
                        </nav>
                    </div>
                </header>
                <main>
                    ${content}
                </main>
            </body>
        </html>
    `;
}

app.get("/", (req, res) => {
    res.send(renderPage("Home | BulSu CampusCart", `
        <section class="hero">
            <div class="hero-copy">
                <p class="eyebrow">The campus marketplace</p>
                <h1>Welcome to BulSU CampusCart</h1>
                <p>Find everyday campus essentials, all in one welcoming place.</p>
                <a class="primary-link" href="/products">Explore products</a>
            </div>
            <div class="hero-art">
                <svg viewBox="0 0 220 180" role="img" aria-label="Illustration of books and a shopping bag">
                    <rect x="36" y="34" width="72" height="96" rx="8" fill="#f2c879"/>
                    <rect x="44" y="42" width="56" height="80" rx="4" fill="#fffaf0"/>
                    <path d="M56 61h32M56 73h32M56 85h24" stroke="#7190a6" stroke-width="5" stroke-linecap="round"/>
                    <path d="M112 70h58l-7 69h-44l-7-69Z" fill="#ffffff"/>
                    <path d="M128 72V57a13 13 0 0 1 26 0v15" fill="none" stroke="#f2c879" stroke-width="7" stroke-linecap="round"/>
                    <path d="M134 94h14" stroke="#7190a6" stroke-width="5" stroke-linecap="round"/>
                </svg>
            </div>
        </section>
    `));
});

app.get("/products", (req, res) => {
    res.send(renderPage("Products | BulSu CampusCart", `
        <section class="products">
            <div class="page-heading">
                <p class="eyebrow">Made for campus life</p>
                <h1>Campus essentials</h1>
                <p>A few student favorites to get you started.</p>
            </div>
            <ul class="product-list">
                <li class="product-card">
                    <div class="product-image image-shirt">
                        <svg viewBox="0 0 180 150" role="img" aria-label="Navy campus t-shirt illustration">
                            <path d="m55 22 17-9h26l17 9 28 20-16 23-15-10v78H38V55L23 65 7 42l28-20 20 0Z" fill="#173b66"/>
                            <path d="M72 13c2 11 8 17 13 17s11-6 13-17" fill="#eef3f8"/>
                            <path d="M63 77h54v8H63z" fill="#f2c879"/>
                            <text x="90" y="71" fill="#fff" font-family="Arial, sans-serif" font-size="12" font-weight="bold" text-anchor="middle">BULSU</text>
                        </svg>
                    </div>
                    <div class="product-details">
                        <h2>Campus T-Shirt</h2>
                        <p>A comfy classic for campus days.</p>
                        <span class="price">₱350</span>
                    </div>
                </li>
                <li class="product-card">
                    <div class="product-image image-notebook">
                        <svg viewBox="0 0 180 150" role="img" aria-label="Cream notebook illustration">
                            <rect x="43" y="17" width="94" height="116" rx="8" fill="#d9c9a7"/>
                            <rect x="51" y="17" width="86" height="116" rx="7" fill="#fffdf7"/>
                            <path d="M68 48h49M68 64h49M68 80h49M68 96h39" stroke="#bac8d2" stroke-width="3" stroke-linecap="round"/>
                            <path d="M51 34h10M51 51h10M51 68h10M51 85h10M51 102h10M51 119h10" stroke="#173b66" stroke-width="3" stroke-linecap="round"/>
                            <path d="M111 17v25l-9-6-9 6V17" fill="#f2c879"/>
                        </svg>
                    </div>
                    <div class="product-details">
                        <h2>Class Notebook</h2>
                        <p>Keep lecture notes neat and ready.</p>
                        <span class="price">₱80</span>
                    </div>
                </li>
                <li class="product-card">
                    <div class="product-image image-bottle">
                        <svg viewBox="0 0 180 150" role="img" aria-label="Reusable blue water bottle illustration">
                            <rect x="73" y="17" width="34" height="19" rx="5" fill="#173b66"/>
                            <path d="M77 36h26l12 16v68a10 10 0 0 1-10 10H75a10 10 0 0 1-10-10V52l12-16Z" fill="#7faeaa"/>
                            <path d="M67 71h46v25H67z" fill="#ffffff" opacity=".8"/>
                            <path d="M77 81h26M77 89h18" stroke="#527b78" stroke-width="3" stroke-linecap="round"/>
                            <path d="M79 43h22" stroke="#c6e2d9" stroke-width="4" stroke-linecap="round"/>
                        </svg>
                    </div>
                    <div class="product-details">
                        <h2>Water Bottle</h2>
                        <p>A reusable bottle for busy days.</p>
                        <span class="price">₱250</span>
                    </div>
                </li>
            </ul>
        </section>
    `));
});

app.listen(PORT, () => {
    console.log("Shop at http://localhost:" + PORT);
});
