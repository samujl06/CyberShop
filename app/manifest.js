export default function manifest() {

    return {
        name: "CyberShop - Tienda de videojuegos",
        short_name: "CyberShop",
        description: "Tu tienda de videojuegos favorita",

        start_url: "/",
        scope: "/",
        display: "standalone",

        background_color: "#0b0e17",
        theme_color: "#7c3aed",

        lang: "es",

        icons: [
            {
                src: "/icons/icon-192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "/icons/icon-512.png",
                sizes: "512x512",
                type: "image/png"
            }
        ]
    };
}