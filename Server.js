const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const connectDB = require("./Config/db")

// expicit route dena bhi jaruri hai bht isme
dotenv.config({ path: "./.env" })

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api", require("./Routes/apiRoutes"))
app.use("/auth", require("./Routes/authRoutes"))


// Number is importat hai 
const PORT = Number(process.env.PORT) || 5000
console.log("Running on PORT:", PORT)

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT} 😄`)
})
