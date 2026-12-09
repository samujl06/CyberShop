'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function crearDesarrolladora(formData) {

    const nombre = formData.get("nombre").trim();
    const pais = formData.get("pais").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.desarrolladora.create({
        data: {
            nombre,
            pais,
            descripcion
        }
    });

    revalidatePath("/desarrolladoras");
    redirect("/desarrolladoras");
}

export async function modificarDesarrolladora(id, formData) {

    const nombre = formData.get("nombre").trim();
    const pais = formData.get("pais").trim();
    const descripcion = formData.get("descripcion").trim();

    if (!nombre) {
        throw new Error("El nombre es obligatorio");
    }

    await prisma.desarrolladora.update({
        where: {
            id: Number(id)
        },
        data: {
            nombre,
            pais,
            descripcion
        }
    });

    revalidatePath("/desarrolladoras");
    revalidatePath("/videojuegos");

    redirect(`/desarrolladoras/${id}`);
}

export async function eliminarDesarrolladora(id) {

    await prisma.desarrolladora.delete({
        where: {
            id: Number(id)
        }
    });

    revalidatePath("/desarrolladoras");
    revalidatePath("/videojuegos");

    redirect("/desarrolladoras");
}