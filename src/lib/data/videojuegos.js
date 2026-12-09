'use server';

import prisma from '@/lib/prisma';

export async function getVideojuegos() {

    try {

        return await prisma.videojuego.findMany({
            include: {
                desarrolladora: true,
                categorias: true
            }
        });

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getVideojuego(id) {

    try {

        return await prisma.videojuego.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                desarrolladora: true,
                categorias: true
            }
        });

    } catch (error) {

        console.error(error);
        return null;

    }
}