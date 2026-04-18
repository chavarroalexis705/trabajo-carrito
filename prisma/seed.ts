import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding Urban store database...")

  await prisma.product.deleteMany()

  await prisma.product.createMany({
    data: [
      {
        name: "Camiseta Urban Negra",
        description: "Camiseta de algodón 100% premium con corte regular fit pensada para el día a día urbano. Su tejido de 180 g/m² garantiza durabilidad y comodidad en cualquier clima. El color negro intenso no destiñe gracias a su proceso de tintura ecológica certificada. Cuello redondo reforzado con cinta interior para mantener su forma después de cada lavado. Perfecta para combinar con jeans, joggers o sobre una camisa abierta. Disponible en tallas XS a XXL. Fabricada con materiales sostenibles bajo estándares de comercio justo.",
        price: 45000,
        stock: 25,
        image: "/image/camiseta-negra.jpg",
        images: JSON.stringify(["/image/camiseta-negra.jpg", "/image/camiseta-negra 2.jpg", "/image/camiseta-negra 3.jpg", "/image/camiseta-negra 4.jpg", "/image/camiseta-negra 5.jpg"]),
        category: "Ropa",
        hasSizes: true,
      },
      {
        name: "Sudadera Urban Oversize",
        description: "Sudadera de algodón french terry 320 g/m² con corte oversize inspirado en la cultura streetwear de Nueva York. Capucha doble capa con cordón plano ajustable y bolsillo canguro delantero con costuras reforzadas. El acabado interior afelpado brinda calidez extra en días fríos sin sacrificar estilo. Su silueta holgada permite capas debajo sin perder comodidad. Costuras laterales en canalé para mayor elasticidad y libertad de movimiento. Ideal para salidas casuales, sesiones de skate o simplemente para estar cómodo en casa. Lavable a máquina sin deformación garantizada.",
        price: 95000,
        stock: 15,
        image: "/image/sudadera-oversize.jpg",
        images: JSON.stringify(["/image/sudadera-oversize.jpg", "/image/sudadera-oversize-2.jpg", "/image/sudadera-oversize-3.jpg", "/image/sudadera-oversize-4.jpg"]),
        category: "Ropa",
        hasSizes: true,
      },
      {
        name: "Jeans Urban Slim",
        description: "Jeans de corte slim fit fabricados en denim elástico de 11 oz con 2% elastano para máxima comodidad y libertad de movimiento. Su silueta ajustada desde la cadera hasta el tobillo estiliza la figura sin sentirse apretado. Detalles de desgaste sutil en muslos y rodillas que le dan un acabado auténtico y urbano. Cinco bolsillos funcionales con costuras en contraste color cobre. Cierre con botón metálico y cremallera reforzada. Resistente a múltiples lavados manteniendo su forma y color. Compatible con zapatillas, botas o mocasines para distintos looks del día a día.",
        price: 120000,
        stock: 20,
        image: "/image/jeans-slim.jpg",
        images: JSON.stringify(["/image/jeans-slim.jpg", "/image/jeans-slim 2.jpg", "/image/jeans-slim 3.jpg", "/image/jeans-slim 4.jpg"]),
        category: "Ropa",
        hasSizes: true,
      },
      {
        name: "Chaqueta Urban Street",
        description: "Chaqueta estilo streetwear con exterior en nylon ripstop resistente al agua y forro interior en microfleece para días de lluvia o viento. Diseño oversized con hombros caídos y mangas anchas que sigue las tendencias actuales de la moda urbana. Tres bolsillos frontales con cremallera YKK oculta y un bolsillo interior para documentos o teléfono. Capucha desmontable con cierre a presión para adaptarse a distintas situaciones climáticas. Puños y dobladillo con canalé elástico para un mejor sellado contra el frío. Una pieza versátil que va desde el skatepark hasta una salida nocturna sin perder estilo.",
        price: 180000,
        stock: 10,
        image: "/image/chaqueta-street.jpg",
        images: JSON.stringify(["/image/chaqueta-street.jpg", "/image/chaqueta-street 2.jpg", "/image/chaqueta-street 3.jpg", "/image/chaqueta-street 4.jpg", "/image/chaqueta-street 5.jpg", "/image/chaqueta-street 6.jpg"]),
        category: "Ropa",
        hasSizes: true,
      },
      {
        name: "Adidas Campus",
        description: "Zapatillas Adidas Campus en su versión más icónica del streetwear contemporáneo. Upper en gamuza premium con refuerzos en los laterales y talón para mayor durabilidad. Suela de goma vulcanizada con perfil bajo que proporciona un agarre firme en superficies urbanas. Plantilla acolchada con tecnología OrthoLite para amortiguación durante todo el día. Lengüeta acolchada y tira trasera para facilitar el calzado. El logo de los tres trazos bordado en los laterales es un símbolo de autenticidad y cultura urbana. Compatible con cualquier outfit casual, desde joggers hasta pantalones de vestir.",
        price: 320000,
        stock: 12,
        image: "/image/Adidas Campus.jpg",
        images: JSON.stringify(["/image/Adidas Campus.jpg", "/image/Adidas Campus 3.jpg", "/image/Adidas Campus 4.jpg"]),
        category: "Zapatillas",
        hasSizes: true,
      },
      {
        name: "Bolso Coach Original",
        description: "Bolso de la reconocida marca Coach fabricado en cuero genuino de primera calidad con acabado suave al tacto. Diseño estructurado con asa superior y correa ajustable removible para llevarlo al hombro o en bandolera. Interior forrado en tela satinada con múltiples compartimentos organizadores: bolsillo con cremallera, bolsillos laterales para teléfono y tarjetero integrado. Cierre superior con cremallera YKK dorada para mayor seguridad. Herrajes en tono dorado envejecido que complementan el diseño elegante y sofisticado. Ideal para el trabajo, salidas casuales o eventos especiales. Incluye bolsa de guardado.",
        price: 450000,
        stock: 8,
        image: "/image/bolso coah.jpg",
        images: JSON.stringify(["/image/bolso coah.jpg"]),
        category: "Bolsos",
        hasSizes: false,
      },
      {
        name: "Mochila ToTTo",
        description: "Mochila Totto de 25 litros diseñada para el ritmo de vida urbano y estudiantil. Fabricada en poliéster 600D resistente al agua con costuras reforzadas en todos los puntos de tensión. Compartimento principal con organizador interno para laptop de hasta 15.6 pulgadas con protección acolchada. Bolsillo frontal con organización completa para accesorios pequeños y bolígrafos. Bolsillos laterales en malla elástica para botella de agua o paraguas. Sistema de correas acolchadas y espalda ergonómica con canal de ventilación para mayor comodidad en trayectos largos. Asa superior reforzada para colgarla fácilmente.",
        price: 185000,
        stock: 18,
        image: "/image/mochilla ToTTo.jpg",
        images: JSON.stringify(["/image/mochilla ToTTo.jpg"]),
        category: "Bolsos",
        hasSizes: false,
      },
      {
        name: "Termo Urban",
        description: "Termo de acero inoxidable 18/8 con doble pared al vacío que mantiene bebidas frías hasta 24 horas y calientes hasta 12 horas. Capacidad de 500 ml ideal para el día a día en la ciudad, el gimnasio o la oficina. Tapa hermética con rosca de seguridad que evita derrames aunque se guarde en la mochila. Boca ancha de 5 cm que facilita el llenado con hielo y la limpieza profunda. Exterior con recubrimiento en polvo antideslizante que proporciona un agarre firme y evita condensación. Libre de BPA y materiales nocivos, apto para uso con bebidas carbonatadas. Diseño minimalista con grabado láser que no se borra con el uso.",
        price: 75000,
        stock: 30,
        image: "/image/Termo.jpg",
        images: JSON.stringify(["/image/Termo.jpg", "/image/termo 2.jpg", "/image/termo 3.jpg", "/image/termo 4.jpg"]),
        category: "Accesorios",
        hasSizes: false,
      },
    ]
  })

  console.log("Urban seed completed 🚀")
}

main()
  .catch((e) => {
    console.error("Error en seed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })