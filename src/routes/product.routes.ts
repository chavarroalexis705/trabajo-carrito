import { Router } from "express"
import { PrismaClient } from "@prisma/client"

const router = Router()
const prisma = new PrismaClient()

// Obtener todos los productos
router.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany()
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" })
  }
})

// Obtener producto por ID
router.get("/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id)

    const product = await prisma.product.findUnique({
      where: { id }
    })

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" })
    }

    res.json(product)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener producto" })
  }
})

// Bajar stock al agregar al carrito
router.patch("/products/:id/stock", async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { quantity } = req.body

    const product = await prisma.product.findUnique({ where: { id } })

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" })
    }

    if (product.stock < quantity) {
      return res.status(400).json({ error: "Stock insuficiente" })
    }

    const updated = await prisma.product.update({
      where: { id },
      data: { stock: product.stock - quantity },
    })

    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar stock" })
  }
})

export default router