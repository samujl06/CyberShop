import Link from "next/link";
import {
    crearVideojuego,
    modificarVideojuego
} from "@/lib/actions/videojuegos";

export default function FormVideojuego({
    desarrolladoras,
    categorias,
    videojuego = null
}) {

    const accion = videojuego
        ? modificarVideojuego.bind(null, videojuego.id)
        : crearVideojuego;

    return (
        <form action={accion} className="formulario">

            <label htmlFor="nombre">Nombre</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                defaultValue={videojuego?.nombre || ""}
                required
            />

            <label htmlFor="descripcion">Descripción</label>

            <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                defaultValue={videojuego?.descripcion || ""}
            />

            <label htmlFor="precio">Precio (€)</label>

            <input
                type="number"
                id="precio"
                name="precio"
                min="0"
                step="0.01"
                defaultValue={videojuego?.precio ?? ""}
                required
            />

            <label htmlFor="stock">Stock</label>

            <input
                type="number"
                id="stock"
                name="stock"
                min="0"
                step="1"
                defaultValue={videojuego?.stock ?? ""}
                required
            />

            <label htmlFor="desarrolladoraId">
                Desarrolladora
            </label>

            <select
                id="desarrolladoraId"
                name="desarrolladoraId"
                defaultValue={videojuego?.desarrolladoraId ?? ""}
            >

                <option value="">Sin desarrolladora</option>

                {desarrolladoras.map(desarrolladora => (
                    <option
                        key={desarrolladora.id}
                        value={desarrolladora.id}
                    >
                        {desarrolladora.nombre}
                    </option>
                ))}

            </select>

            <fieldset className="opciones">

                <legend>Categorías</legend>

                {categorias.map(categoria => (
                    <label key={categoria.id}>

                        <input
                            type="checkbox"
                            name="categorias"
                            value={categoria.id}
                            defaultChecked={
                                videojuego?.categorias.some(
                                    c => c.id === categoria.id
                                ) ?? false
                            }
                        />

                        {categoria.nombre}

                    </label>
                ))}

            </fieldset>

            {videojuego?.foto && (
                <>
                    <label>Imagen actual</label>

                    <img
                        src={videojuego.foto}
                        alt={videojuego.nombre}
                        className="imagenFormulario"
                    />
                </>
            )}

            <label htmlFor="foto">
                {videojuego ? "Cambiar imagen" : "Imagen del videojuego"}
            </label>

            <input
                type="file"
                id="foto"
                name="foto"
                accept="image/jpeg,image/png,image/webp"
            />
            
            <button type="submit">
                {videojuego
                    ? "Guardar cambios"
                    : "Crear videojuego"}
            </button>

            <Link
                href={videojuego
                    ? `/videojuegos/${videojuego.id}`
                    : "/videojuegos"}
                className="cancelar"
            >
                Cancelar
            </Link>

        </form>
    );
}