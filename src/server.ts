import express from "express"
import cors from "cors"
import productRoutes from "./routes/product.routes"

const app = express()

app.use(cors())
app.use(express.json())

app.use(productRoutes)

app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀")
})

app.listen(3001, () => {
  console.log("Server corriendo en http://localhost:3001")
})