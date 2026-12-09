'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { subirImagen, eliminarImagen } from "@/lib/cloudinary";

export async function crearVideojuego(formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();
    const precio = Number(formData.get("precio"));
    const stock = Number(formData.get("stock"));
    const desarrolladoraId = formData.get("desarrolladoraId");
    const categorias = formData.getAll("categorias");
    const archivo = formData.get("foto");

    if (!nombre || !Number.isFinite(precio) || precio < 0 ||
        !Number.isInteger(stock) || stock < 0) {

        throw new Error("Los datos introducidos no son válidos");
    }

    const foto = await subirImagen(archivo);

    await prisma.videojuego.create({
        data: {
            nombre,
            descripcion,
            precio,
            stock,
            foto,

            desarrolladoraId: desarrolladoraId
                ? Number(desarrolladoraId)
                : null,

            categorias: {
                connect: categorias.map(id => ({
                    id: Number(id)
                }))
            }
        }
    });

    revalidatePath("/videojuegos");
    revalidatePath("/desarrolladoras");
    revalidatePath("/categorias");

    redirect("/videojuegos");
}

export async function modificarVideojuego(id, formData) {

    const nombre = formData.get("nombre").trim();
    const descripcion = formData.get("descripcion").trim();
    const precio = Number(formData.get("precio"));
    const stock = Number(formData.get("stock"));
    const desarrolladoraId = formData.get("desarrolladoraId");
    const categorias = formData.getAll("categorias");
    const archivo = formData.get("foto");

    if (!nombre || !Number.isFinite(precio) || precio < 0 ||
        !Number.isInteger(stock) || stock < 0) {

        throw new Error("Los datos introducidos no son válidos");
    }

    const videojuegoActual = await prisma.videojuego.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!videojuegoActual) {
        throw new Error("El videojuego no existe");
    }

    let foto = videojuegoActual.foto;

    if (archivo && archivo.size > 0) {
        foto = await subirImagen(archivo);
    }

    await prisma.videojuego.update({
        where: {
            id: Number(id)
        },
        data: {
            nombre,
            descripcion,
            precio,
            stock,
            foto,

            desarrolladoraId: desarrolladoraId
                ? Number(desarrolladoraId)
                : null,

            categorias: {
                set: categorias.map(id => ({
                    id: Number(id)
                }))
            }
        }
    });

    if (videojuegoActual.foto && foto !== videojuegoActual.foto) {

        try {
            await eliminarImagen(videojuegoActual.foto);
        } catch (error) {
            console.error("Error al eliminar la imagen antigua:", error);
        }

    }

    revalidatePath("/videojuegos");
    revalidatePath(`/videojuegos/${id}`);
    revalidatePath("/desarrolladoras");
    revalidatePath("/categorias");

    redirect(`/videojuegos/${id}`);
}

export async function eliminarVideojuego(id) {

    const videojuego = await prisma.videojuego.delete({
        where: {
            id: Number(id)
        }
    });

    if (videojuego.foto) {

        try {
            await eliminarImagen(videojuego.foto);
        } catch (error) {
            console.error("Error al eliminar la imagen:", error);
        }

    }

    revalidatePath("/videojuegos");
    revalidatePath("/desarrolladoras");
    revalidatePath("/categorias");

    redirect("/videojuegos");
}