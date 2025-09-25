import http from "http"
import { getAllUser, updateUser, saveData } from "./db.js"

const server = http.createServer(async (req, res) => {
  const method = req.method.toLowerCase()
  const url = req.url
  console.log({ method, url })

  if (method === "get" && url === "/books") {
    const books = await getAllUser()
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(JSON.stringify(books))

  } else if (method === "post" && url === "/books") {
    let body = ""
    req.on("data", chunk => (body += chunk))
    req.on("end", async () => {
      try {
        const book = JSON.parse(body)
        const result = await saveData(book)
        res.writeHead(201, { "Content-Type": "application/json" })
        res.end(JSON.stringify(result))
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ error: "Invalid JSON" }))
      }
    })

  } else if (method === "put" && url.startsWith("/books/")) {
    const id = parseInt(url.split("/")[2], 10)
    let body = ""
    req.on("data", chunk => (body += chunk))
    req.on("end", async () => {
      try {
        const data = JSON.parse(body)
        const users = await updateUser(id, data)
        res.writeHead(200, { "Content-Type": "application/json" })
        res.end(JSON.stringify(users))
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ error: e.message }))
      }
    })

  } else if (method === "get" && url.startsWith("/books/")) {
    const id = parseInt(url.split("/")[2], 10)
    try {
      const books = await getAllUser()
      const book = books.find(b => b.id === id)
      if (!book) {
        res.writeHead(404, { "Content-Type": "application/json" })
        return res.end(JSON.stringify({ message: "Book not found" }))
      }
      res.writeHead(200, { "Content-Type": "application/json" })
      res.end(JSON.stringify(book))
    } catch (err) {
      res.writeHead(500, { "Content-Type": "application/json" })
      res.end(JSON.stringify({ error: err.message }))
    }

  } else if (method === "delete" && url.startsWith("/books/")) {
    const id = parseInt(url.split("/")[2], 10)
    try {
      const books = await getAllUser()
      const book = books.find(b => b.id === id)
      if (!book) {
        res.writeHead(404, { "Content-Type": "application/json" })
        return res.end(JSON.stringify({ message: "Book not found" }))
      }
      const newBooks = books.filter(b => b.id !== id)
      await saveData(newBooks)
      res.writeHead(200, { "Content-Type": "application/json" })
      res.end(JSON.stringify({ message: "Book deleted" }))
    } catch (err) {
      res.writeHead(500, { "Content-Type": "application/json" })
      res.end(JSON.stringify({ error: err.message }))
    }

  } else {
    res.writeHead(404, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ message: "API not found" }))
  }
})

server.listen(3000, () => {
  console.log("server running")
})
