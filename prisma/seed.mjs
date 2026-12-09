import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });



const desarrolladoras = [
    {
        nombre: "Rockstar Games",
        pais: "Estados Unidos",
        descripcion: "Desarrolladora de videojuegos de mundo abierto."
    },
    {
        nombre: "Ubisoft",
        pais: "Francia",
        descripcion: "Desarrolladora de videojuegos de acción y aventura."
    },
    {
        nombre: "FromSoftware",
        pais: "Japón",
        descripcion: "Desarrolladora de videojuegos de rol y acción."
    },
    {
        nombre: "Naughty Dog",
        pais: "Estados Unidos",
        descripcion: "Desarrolladora de videojuegos narrativos."
    },
    {
        nombre: "CD Projekt Red",
        pais: "Polonia",
        descripcion: "Desarrolladora especializada en videojuegos de rol."
    }
];


const categorias = [
    {
        nombre: "Acción",
        descripcion: "Videojuegos centrados en el combate."
    },
    {
        nombre: "Aventura",
        descripcion: "Videojuegos de exploración e historia."
    },
    {
        nombre: "Mundo abierto",
        descripcion: "Videojuegos con libertad de exploración."
    },
    {
        nombre: "RPG",
        descripcion: "Videojuegos de rol y evolución de personajes."
    },
    {
        nombre: "Supervivencia",
        descripcion: "Videojuegos centrados en sobrevivir."
    }
];


const videojuegos = [
    {
        nombre: "Grand Theft Auto V",
        descripcion: "Videojuego de acción en mundo abierto.",
        precio: 29.99,
        stock: 30
    },
    {
        nombre: "Red Dead Redemption 2",
        descripcion: "Aventura ambientada en el salvaje oeste.",
        precio: 39.99,
        stock: 25
    },
    {
        nombre: "Assassin's Creed Valhalla",
        descripcion: "Aventura ambientada en la época vikinga.",
        precio: 49.99,
        stock: 15
    },
    {
        nombre: "Elden Ring",
        descripcion: "Videojuego de rol y acción en mundo abierto.",
        precio: 59.99,
        stock: 20
    },
    {
        nombre: "The Last of Us Part II",
        descripcion: "Aventura en un mundo postapocalíptico.",
        precio: 39.99,
        stock: 10
    },
    {
        nombre: "Cyberpunk 2077",
        descripcion: "Videojuego de rol ambientado en una ciudad futurista.",
        precio: 49.99,
        stock: 35
    },
    {
        nombre: "The Witcher 3",
        descripcion: "Aventura de rol en un mundo de fantasía.",
        precio: 29.99,
        stock: 40
    }
];



const load = async () => {
    try {


        const desarrolladorasCreadas = [];

        for (const desarrolladora of desarrolladoras) {

            let nuevaDesarrolladora =
                await prisma.desarrolladora.findFirst({
                    where: {
                        nombre: desarrolladora.nombre
                    }
                });

            if (!nuevaDesarrolladora) {
                nuevaDesarrolladora =
                    await prisma.desarrolladora.create({
                        data: desarrolladora
                    });
            }

            desarrolladorasCreadas.push(nuevaDesarrolladora);
        }

        console.log("Desarrolladoras cargadas correctamente");



        const categoriasCreadas = [];

        for (const categoria of categorias) {

            let nuevaCategoria = await prisma.categoria.findFirst({
                where: {
                    nombre: categoria.nombre
                }
            });

            if (!nuevaCategoria) {
                nuevaCategoria = await prisma.categoria.create({
                    data: categoria
                });
            }

            categoriasCreadas.push(nuevaCategoria);
        }

        console.log("Categorías cargadas correctamente");


        // RELACIONES

        const relaciones = [
            [0, [0, 1, 2]],
            [0, [0, 1, 2]],
            [1, [0, 1, 2, 3]],
            [2, [0, 2, 3]],
            [3, [0, 1, 4]],
            [4, [0, 2, 3]],
            [4, [1, 2, 3]]
        ];



        for (let i = 0; i < videojuegos.length; i++) {

            const videojuegoExistente =
                await prisma.videojuego.findFirst({
                    where: {
                        nombre: videojuegos[i].nombre
                    }
                });

            if (!videojuegoExistente) {

                await prisma.videojuego.create({
                    data: {
                        ...videojuegos[i],

                        desarrolladoraId:
                            desarrolladorasCreadas[relaciones[i][0]].id,

                        categorias: {
                            connect: relaciones[i][1].map(indice => ({
                                id: categoriasCreadas[indice].id
                            }))
                        }
                    }
                });
            }
        }

        console.log("Videojuegos cargados correctamente");

        console.log("Datos insertados correctamente");

    } catch (e) {

        console.error(e);
        process.exitCode = 1;

    } finally {

        await prisma.$disconnect();

    }
};

load();