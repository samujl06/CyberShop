import Link from "next/link";

export default function CardDesarrolladora({ desarrolladora }) {
    const { id, nombre, pais, descripcion, videojuegos } = desarrolladora;

    return (
        <article className="card">

            <h2>{nombre}</h2>

            <p>País: {pais}</p>

            <p>{descripcion}</p>

            <p>
                Número de videojuegos: {
                    videojuegos.length
                }
            </p>

            <h3>Videojuegos</h3>

            <ul>
                {videojuegos.map(videojuego => (
                    <li key={videojuego.id}>
                        {videojuego.nombre}
                    </li>
                ))}
            </ul>

            <Link
                href={`/desarrolladoras/${id}`}
                className="boton"
            >
                Ver detalles
            </Link>

        </article>
    );
}