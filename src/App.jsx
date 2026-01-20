import { useState } from "react"
import Home from "./Home"
import Books from "./Books"
import Register from "./reg"
import Contact from "./contact"

function App() {
  const [page, setPage] = useState("home");

  return (
    <div >
      <h1>Online Book Store</h1>

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("books")}>Books</button>
      <button onClick={() => setPage("register")}>Register</button>
      <button onClick={() => setPage("contact")}>Contact</button>

      <hr />

      {page === "home" && <Home />}
      {page === "books" && <Books />}
      {page === "register" && <Register />}
      {page === "contact" && <Contact />}
    </div>
  );
}

export default App;

