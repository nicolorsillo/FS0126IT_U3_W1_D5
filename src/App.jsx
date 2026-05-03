import "bootstrap/dist/css/bootstrap.min.css"
import "./assets/styles/App.scss"
import NetflixBar from "./components/NetflixBar"
import MovieSagas from "./components/MovieSagas"
import NetflixFooter from "./components/NetflixFooter"
// import NetflixSettings from "./components/NetflixSettings"
// import NetflixAccount from "./components/NetflixAccount"

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 position-relative bg-dark">
      <header className="position-sticky sticky-top">
        <NetflixBar />
      </header>
      <main className="flex-grow-1">
        <MovieSagas />
        {/* <NetflixSettings /> */}
        {/* <NetflixAccount /> */}
      </main>
      <footer className="mt-5">
        <NetflixFooter />
      </footer>
    </div>
  )
}

export default App
