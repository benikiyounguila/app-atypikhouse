import { hydrateRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "../App"

// Hydrate the SSR content
hydrateRoot(
  document.getElementById("root"),
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
