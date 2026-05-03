import { Component } from "react"
import Poster from "./Poster"
import { Container, Alert } from "react-bootstrap"

class PostersCarousel extends Component {
  state = {
    movies: [],
    isLoading: true,
    isError: false,
  }

  getPoster = (saga) => {
    fetch(`http://www.omdbapi.com/?apikey=5287d63b&s=${saga}`)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error("Errore nella risposta del server")
        }
      })
      .then((data) => {
        if (data.Response === "True") {
          const filteredMovies = data.Search.filter(
            (item) => item.Type === "movie",
          )

          this.setState({
            movies: filteredMovies,
            isLoading: false,
            isError: false,
          })
        } else {
          throw new Error(data.Error)
        }
      })
      .catch((err) => {
        console.error("ERRORE NEL RECUPERO FILM:", err)
        this.setState({
          isLoading: false,
          isError: true,
        })
      })
  }

  componentDidMount() {
    this.getPoster(this.props.saga.toLowerCase().replace(/\s+/g, "-"))
  }

  render() {
    const saga = this.props.saga
    const { isLoading, isError, movies } = this.state
    const limit = this.props.slice || 20

    if (isLoading) {
      return (
        <Alert variant="light" className="mx-4 mx-lg-5 my-3">
          Caricamento in corso...
        </Alert>
      )
    }
    if (isError) {
      return (
        <Alert variant="danger" className="mx-4 mx-lg-5 my-3">
          Errore nel recupero dei film
        </Alert>
      )
    }

    if (movies.length === 0) {
      return (
        <Alert variant="warning" className="mx-4 mx-lg-5 my-3">
          Nessun film trovato
        </Alert>
      )
    }
    return (
      <>
        <Container fluid className="mt-4 p-0">
          <h4 className="mx-4 mx-lg-5">{saga}</h4>
          <div className="position-relative d-flex">
            <div
              id={this.props.saga.toLowerCase().replace(/\s+/g, "-")}
              className="d-flex gap-2 overflow-x-scroll overflow-y-hidden snap-stop py-3 ms-4 ms-lg-5 pe-4 pe-lg-5"
            >
              {movies.slice(0, limit).map((movie) => (
                <Poster key={movie.imdbID} poster={movie.Poster} />
              ))}
            </div>
            <div className="bg-transparent-gradient w-25 h-100 position-absolute end-0 top-0 pe-none carousel-gradient"></div>
            <div data-bs-theme="light">
              <a
                className="carousel-control-prev p-0 carousel-button btn-scroll"
                onClick={() => {
                  const container = document.getElementById(
                    this.props.saga.toLowerCase().replace(/\s+/g, "-"),
                  )
                  container.scrollBy({
                    left: -(container.scrollWidth * 0.2),
                    behavior: "smooth",
                  })
                }}
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </a>
              <a
                className="carousel-control-next p-0 carousel-button btn-scroll"
                onClick={() => {
                  const container = document.getElementById(
                    this.props.saga.toLowerCase().replace(/\s+/g, "-"),
                  )
                  container.scrollBy({
                    left: container.scrollWidth * 0.2,
                    behavior: "smooth",
                  })
                }}
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </a>
            </div>
          </div>
        </Container>
      </>
    )
  }
}

export default PostersCarousel
