import Link from "next/link";

export default function Home() {
    return (
        <main className="inicio">

            <section className="hero">

                <p>TU PRÓXIMA AVENTURA EMPIEZA AQUÍ</p>

                <h1>Sube de nivel</h1>

                <p>
                    Explora nuevos mundos y descubre
                    tus videojuegos favoritos.
                </p>

                <Link href="/videojuegos" className="boton">
                    Explorar videojuegos
                </Link>

            </section>

            <section className="listado">

                <Link href="/videojuegos" className="card">
                    <h2>🎮 Videojuegos</h2>
                    <p>Explora nuestro catálogo de videojuegos.</p>
                </Link>

                <Link href="/desarrolladoras" className="card">
                    <h2>🏢 Desarrolladoras</h2>
                    <p>Conoce los estudios detrás de tus juegos.</p>
                </Link>

                <Link href="/categorias" className="card">
                    <h2>🕹️ Categorías</h2>
                    <p>Encuentra tu género de videojuegos favorito.</p>
                </Link>

            </section>

        </main>
    );
}