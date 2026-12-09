import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorker from "@/components/ServiceWorker";

export const metadata = {
    title: "CyberShop",
    description: "Tienda online de videojuegos"
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>

                <Header />

                {children}

                <Footer />

                <ServiceWorker />

            </body>
        </html>
    );
}