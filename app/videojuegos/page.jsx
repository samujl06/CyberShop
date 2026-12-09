import { Suspense } from "react";
import Link from "next/link";
import CardVideojuego from "@/components/CardVideojuego";
import { getVideojuegos } from "@/lib/data/videojuegos";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <main>

            <h1>Videojuegos</h1>

            <div className="acciones">
                <Link
                    href="/videojuegos/nueva"
                    className="boton"
                >
                    + Nuevo videojuego
                </Link>
            </div>

            <Suspense fallback={<p>Cargando videojuegos...</p>}>
                <Content />
            </Suspense>

        </main>
    );
}

async function Content() {

    const videojuegos = await getVideojuegos();

    if (!videojuegos) {
        return <p>Error al cargar los videojuegos.</p>;
    }

    return (
        <section className="listado">

            {videojuegos.map(videojuego => (
                <CardVideojuego
                    key={videojuego.id}
                    videojuego={videojuego}
                />
            ))}

        </section>
    );
}