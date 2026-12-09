import Link from "next/link";
import { notFound } from "next/navigation";
import { getVideojuego } from "@/lib/data/videojuegos";
import BotonEliminar from "@/components/BotonEliminar";
import { eliminarVideojuego } from "@/lib/actions/videojuegos";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const videojuego = await getVideojuego(id);

    if (!videojuego) {
        notFound();
    }

    return (
        <main>

            <h1>{videojuego.nombre}</h1>

            <article className="detalle">

                <h2>Información del videojuego</h2>

                {videojuego.foto && (
                    <img
                        src={videojuego.foto}
                        alt={videojuego.nombre}
                        className="imagenDetalle"
                    />
                )}
                
                <p>{videojuego.descripcion}</p>

                <p>Precio: {videojuego.precio.toFixed(2)} €</p>

                <p>Stock: {videojuego.stock}</p>

                <p>
                    Desarrolladora: {
                        videojuego.desarrolladora?.nombre ||
                        "Sin desarrolladora"
                    }
                </p>

                <h3>Categorías</h3>

                <ul>
                    {videojuego.categorias.map(categoria => (
                        <li key={categoria.id}>
                            {categoria.nombre}
                        </li>
                    ))}
                </ul>

                <div className="accionesDetalle">

                    <Link
                        href={`/videojuegos/${videojuego.id}/editar`}
                        className="boton editar"
                    >
                        Editar videojuego
                    </Link>

                    <BotonEliminar
                        accion={eliminarVideojuego.bind(null, videojuego.id)}
                    />

                    <Link href="/videojuegos" className="boton">
                        Volver al catálogo
                    </Link>

                </div>
            </article>

        </main>
    );
}