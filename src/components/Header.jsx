import Link from "next/link";

export default function Header() {
    const enlaces = [
        { ruta: "/", texto: "Inicio" },
        { ruta: "/videojuegos", texto: "Videojuegos" },
        { ruta: "/desarrolladoras", texto: "Desarrolladoras" },
        { ruta: "/categorias", texto: "Categorías" }
    ];

    return (
        <header className="cabecera">

            <Link href="/" className="logo">
                🎮 CyberShop
            </Link>

            <nav>
                {enlaces.map(enlace => (
                    <Link key={enlace.ruta} href={enlace.ruta}>
                        {enlace.texto}
                    </Link>
                ))}
            </nav>

        </header>
    );
}