import Link from "next/link";

export default function CardCategoria({ categoria }) {
    const { id, nombre, descripcion, videojuegos } = categoria;

    return (
        <article className="card">

            <h2>{nombre}</h2>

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
                href={`/categorias/${id}`}
                className="boton"
            >
                Ver detalles
            </Link>

        </article>
    );
}