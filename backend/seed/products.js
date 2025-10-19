import {sql} from "../config/db.js";

const products = [
    {
        name: "Wireless Mouse",
        price: 25.99,
        image: "https://example.com/images/wireless-mouse.jpg",
    },
    {
        name: "Mechanical Keyboard",
        price: 79.99,
        image: "https://example.com/images/mechanical-keyboard.jpg",
    },
    {
        name: "HD Monitor",
        price: 199.99,
        image: "https://example.com/images/hd-monitor.jpg",
    },
    {
        name: "USB-C Hub",
        price: 49.99,
        image: "https://example.com/images/usb-c-hub.jpg",
    },
    {
        name: "External Hard Drive",
        price: 89.99,
        image: "https://example.com/images/external-hard-drive.jpg",
    },
];

const seedProducts = async () => {
    await sql`TRUNCATE TABLE products RESTART IDENTITY CASCADE`;
    for (const product of products) {
        await sql`
            INSERT INTO products (name, image, price)
            VALUES (${product.name}, ${product.image}, ${product.price})
        `;
    }
};

seedProducts().then(() => {
    console.log("Products seeded successfully.");
}).catch((error) => {
    console.error("Error seeding products:", error);
});