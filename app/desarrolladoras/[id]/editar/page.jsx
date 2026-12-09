import FormDesarrolladora from "@/components/FormDesarrolladora";
import { getDesarrolladora } from "@/lib/data/desarrolladoras";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {

    const { id } = await params;

    const desarrolladora = await getDesarrolladora(id);

    if (!desarrolladora) {
        notFound();
    }

    return (
        <main>

            <h1>Editar desarrolladora</h1>

            <FormDesarrolladora
                desarrolladora={desarrolladora}
            />

        </main>
    );
}