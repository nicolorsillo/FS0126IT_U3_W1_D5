import { Component } from "react"
import { Button, Container, Form, Row } from "react-bootstrap"
import PostersCarousel from "./PostersCarousel"

class MovieSagas extends Component {
  render() {
    return (
      <>
        <Container fluid className="p-0 mt-3">
          <Row className="mx-4 mx-lg-5">
            <div className="col-12 col-md-6 d-flex align-items-center justify-content-between justify-content-md-start p-0">
              <h2 className="text-nowrap me-5 my-0">Movie Sagas</h2>
              <Form.Select
                aria-label="Select Genres"
                defaultValue={0}
                className="w-auto py-1"
              >
                <option value="0" disabled className="d-none">
                  Genres
                </option>
                <option value="1">All</option>
                <option value="2">Action</option>
                <option value="3">Animation</option>
                <option value="4">Comedy</option>
                <option value="5">Documentary</option>
                <option value="6">Drama</option>
                <option value="7">Fantasy</option>
                <option value="8">Horror</option>
                <option value="9">Musical</option>
                <option value="10">Romance</option>
                <option value="11">Sci-fi</option>
                <option value="12">Western</option>
              </Form.Select>
            </div>
            <div className="col-6 d-flex justify-content-md-end align-items-center p-0 mt-4 mt-md-0">
              <Button variant="outline-light" className="py-0 px-2">
                <i className="bi bi-list"></i>
              </Button>
              <Button variant="outline-light" className="py-0 px-2">
                <i className="bi bi-grid-fill"></i>
              </Button>
            </div>
          </Row>
        </Container>
        <PostersCarousel saga="Police Academy" />
        <PostersCarousel saga="The Naked Gun" slice={3} />
        <PostersCarousel saga="American Pie" slice={7} />
        <PostersCarousel saga="Home Alone" slice={3} />
        <PostersCarousel saga="Pirates of the Caribbean" />
        <PostersCarousel saga="Spider Man" />
        <PostersCarousel saga="Zelda" />
        <PostersCarousel saga="Cajnajsnai" />
      </>
    )
  }
}

export default MovieSagas
