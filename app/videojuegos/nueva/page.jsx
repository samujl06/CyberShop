import FormVideojuego from "@/components/FormVideojuego";
import { getDesarrolladoras } from "@/lib/data/desarrolladoras";
import { getCategorias } from "@/lib/data/categorias";

export const dynamic = "force-dynamic";

export default async function Page() {

    const desarrolladoras = await getDesarrolladoras();
    const categorias = await getCategorias();

    if (!desarrolladoras || !categorias) {
        return <p>Error al cargar los datos.</p>;
    }

    return (
        <main>

            <h1>Nuevo videojuego</h1>

            <FormVideojuego
                desarrolladoras={desarrolladoras}
                categorias={categorias}
            />

        </main>
    );
}