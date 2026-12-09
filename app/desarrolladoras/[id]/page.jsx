import Link from "next/link";
import { notFound } from "next/navigation";
import { getDesarrolladora } from "@/lib/data/desarrolladoras";
import BotonEliminar from "@/components/BotonEliminar";
import { eliminarDesarrolladora } from "@/lib/actions/desarrolladoras";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const desarrolladora = await getDesarrolladora(id);

    if (!desarrolladora) {
        notFound();
    }

    return (
        <main>

            <h1>{desarrolladora.nombre}</h1>

            <article className="detalle">

                <h2>Información de la desarrolladora</h2>

                <p>País: {desarrolladora.pais}</p>

                <p>{desarrolladora.descripcion}</p>

                <p>
                    Número de videojuegos: {
                        desarrolladora.videojuegos.length
                    }
                </p>

                <h3>Videojuegos de la desarrolladora</h3>

                <ul>
                    {desarrolladora.videojuegos.map(videojuego => (
                        <li key={videojuego.id}>
                            <Link href={`/videojuegos/${videojuego.id}`}>
                                {videojuego.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="accionesDetalle">

                    <Link
                        href={`/desarrolladoras/${desarrolladora.id}/editar`}
                        className="boton editar"
                    >
                        Editar desarrolladora
                    </Link>

                    <BotonEliminar
                        accion={eliminarDesarrolladora.bind(
                            null,
                            desarrolladora.id
                        )}
                    />

                    <Link href="/desarrolladoras" className="boton">
                        Volver al listado
                    </Link>

                </div>
            </article>

        </main>
    );
}