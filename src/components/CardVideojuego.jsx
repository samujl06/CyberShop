import Link from "next/link";

export default function CardVideojuego({ videojuego }) {
    const { id, nombre, descripcion, precio, stock, foto, desarrolladora, categorias } = videojuego;

    return (
        <article className="card">

            {foto && (
                <img
                    src={foto}
                    alt={nombre}
                    className="imagenProducto"
                />
            )}

            <h2>{nombre}</h2>

            <p>{descripcion}</p>

            <p>Precio: {precio.toFixed(2)} €</p>

            <p>Stock: {stock}</p>

            <p>
                Desarrolladora: {
                    desarrolladora?.nombre ||
                    "Sin desarrolladora"
                }
            </p>

            <h3>Categorías</h3>

            <ul>
                {categorias.map(categoria => (
                    <li key={categoria.id}>
                        {categoria.nombre}
                    </li>
                ))}
            </ul>

            <Link
                href={`/videojuegos/${id}`}
                className="boton"
            >
                Ver detalles
            </Link>

        </article>
    );
}