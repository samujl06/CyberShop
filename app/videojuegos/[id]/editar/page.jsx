import FormVideojuego from "@/components/FormVideojuego";
import { getVideojuego } from "@/lib/data/videojuegos";
import { getDesarrolladoras } from "@/lib/data/desarrolladoras";
import { getCategorias } from "@/lib/data/categorias";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const videojuego = await getVideojuego(id);
    const desarrolladoras = await getDesarrolladoras();
    const categorias = await getCategorias();

    if (!videojuego) {
        notFound();
    }

    if (!desarrolladoras || !categorias) {
        return <p>Error al cargar los datos.</p>;
    }

    return (
        <main>

            <h1>Editar videojuego</h1>

            <FormVideojuego
                videojuego={videojuego}
                desarrolladoras={desarrolladoras}
                categorias={categorias}
            />

        </main>
    );
}