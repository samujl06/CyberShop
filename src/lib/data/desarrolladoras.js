'use server';

import prisma from '@/lib/prisma';

export async function getDesarrolladoras() {

    try {

        return await prisma.desarrolladora.findMany({
            include: {
                videojuegos: true
            }
        });

    } catch (error) {

        console.error(error);
        return null;

    }
}

export async function getDesarrolladora(id) {

    try {

        return await prisma.desarrolladora.findUnique({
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