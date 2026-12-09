import Link from "next/link";
import {
    crearDesarrolladora,
    modificarDesarrolladora
} from "@/lib/actions/desarrolladoras";

export default function FormDesarrolladora({
    desarrolladora = null
}) {

    const accion = desarrolladora
        ? modificarDesarrolladora.bind(null, desarrolladora.id)
        : crearDesarrolladora;

    return (
        <form action={accion} className="formulario">

            <label htmlFor="nombre">Nombre</label>

            <input
                type="text"
                id="nombre"
                name="nombre"
                defaultValue={desarrolladora?.nombre || ""}
                required
            />

            <label htmlFor="pais">País</label>

            <input
                type="text"
                id="pais"
                name="pais"
                defaultValue={desarrolladora?.pais || ""}
            />

            <label htmlFor="descripcion">Descripción</label>

            <textarea
                id="descripcion"
                name="descripcion"
                rows="5"
                defaultValue={desarrolladora?.descripcion || ""}
            />

            <button type="submit">
                {desarrolladora
                    ? "Guardar cambios"
                    : "Crear desarrolladora"}
            </button>

            <Link
                href={desarrolladora
                    ? `/desarrolladoras/${desarrolladora.id}`
                    : "/desarrolladoras"}
                className="cancelar"
            >
                Cancelar
            </Link>

        </form>
    );
}