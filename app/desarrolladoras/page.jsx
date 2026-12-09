import { Suspense } from "react";
import Link from "next/link";
import CardDesarrolladora from "@/components/CardDesarrolladora";
import { getDesarrolladoras } from "@/lib/data/desarrolladoras";

export const dynamic = "force-dynamic";

export default function Page() {
    return (
        <main>

            <h1>Desarrolladoras</h1>

            <div className="acciones">
                <Link
                    href="/desarrolladoras/nueva"
                    className="boton"
                >
                    + Nueva desarrolladora
                </Link>
            </div>

            <Suspense fallback={<p>Cargando desarrolladoras...</p>}>
                <Content />
            </Suspense>

        </main>
    );
}

async function Content() {

    const desarrolladoras = await getDesarrolladoras();

    if (!desarrolladoras) {
        return <p>Error al cargar las desarrolladoras.</p>;
    }

    return (
        <section className="listado">

            {desarrolladoras.map(desarrolladora => (
                <CardDesarrolladora
                    key={desarrolladora.id}
                    desarrolladora={desarrolladora}
                />
            ))}

        </section>
    );
}