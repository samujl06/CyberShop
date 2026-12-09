'use server';

import prisma from '@/lib/prisma';

export async function getCategorias() {

    try {

        return await prisma.categoria.findMany({
            include: {
                videojuegos: true
            }
        });

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getCategoria(id) {

    try {

        return await prisma.categoria.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                videojuegos: true
            }
        });

    } catch (error) {

        console.error(error);
        return null;

    }
}