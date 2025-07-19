import express from "express"
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom/server"
import App from "../App"

const app = express()
const PORT = process.env.PORT || 3000

// Serve static files
app.use(express.static("dist/client"))

// SSR Route
app.get("*", (req, res) => {
  const context = {}

  const html = renderToString(
    <StaticRouter location={req.url} context={context}>
      <App />
    </StaticRouter>,
  )

  const fullHtml = `
    <!DOCTYPE html>
    <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AtypikHouse - Locations d'habitats atypiques</title>
        <link href="/styles.css" rel="stylesheet">
      </head>
      <body>
        <div id="root">${html}</div>
        <script src="/bundle.js"></script>
      </body>
    </html>
  `

  if (context.url) {
    res.redirect(301, context.url)
  } else {
    res.send(fullHtml)
  }
})

app.listen(PORT, () => {
  console.log(`SSR Server running on http://localhost:${PORT}`)
})
