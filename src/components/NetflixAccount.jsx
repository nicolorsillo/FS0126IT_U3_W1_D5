import { Component } from "react"
import { Container, Row, Col, Button, Image, Form } from "react-bootstrap"

class NetflixAccount extends Component {
  render() {
    return (
      <Container className=" d-flex align-items-top align-items-lg-center justify-content-center min-vh-0">
        <Row className="w-100 mt-3 mt-lg-0">
          <Col xs={11} lg={6} className="mx-auto">
            <h1 className="display-4 fw-normal m-0">Edit Profile</h1>
            <hr className="opacity-10 mb-4 mt-0" />

            <Row>
              <Col md={3} className="mb-4">
                <div className="position-relative">
                  <Image
                    src="./images/avatar.png"
                    className="img-fluid rounded-1"
                    alt="Profile Icon"
                  />
                  <Button
                    variant="dark"
                    size="sm"
                    className="border border-light position-absolute bottom-0 start-0 m-2 rounded-circle p-1"
                  >
                    <div className="bi bi-pencil-fill d-flex justify-content-center align-items-center"></div>
                  </Button>
                </div>
              </Col>

              <Col md={8}>
                <div className="mb-4 bg-secondary">
                  <p className="fs-5 ps-3 py-2 text-white">Strive Student</p>
                </div>

                <div className="mb-4">
                  <Form.Label
                    htmlFor="select-language"
                    className="mb-2 d-block"
                  >
                    Language:
                  </Form.Label>
                  <Form.Select
                    id="select-language"
                    className="w-auto py-1 pe-5"
                    defaultValue="English"
                  >
                    <option>English</option>
                    <option value="1">Italiano</option>
                  </Form.Select>
                </div>

                <hr className="opacity-10 my-4" />

                <div className="mb-4">
                  <Form.Label className="mb-2 d-block fs-5">
                    Maturity Settings:
                  </Form.Label>
                  <div className="bg-body-tertiary d-inline-block px-3 py-1 fw-bold mb-3">
                    ALL MATURITY RATINGS
                  </div>
                  <p className="small mb-3">
                    Show titles of <strong>all maturity ratings</strong> for
                    this profile.
                  </p>
                  <Button
                    variant="outline-secondary"
                    className="px-4 py-1 small"
                  >
                    EDIT
                  </Button>
                </div>

                <hr className="opacity-10 my-4" />

                <div className="mb-4">
                  <Form.Label className="mb-2 d-block">
                    Autoplay controls
                  </Form.Label>
                  <Form.Check
                    type="checkbox"
                    id="autoplayNext"
                    label="Autoplay next episode in a series on all devices."
                    className="small mb-2 d-flex align-items-center gap-2"
                    defaultChecked
                  />
                  <Form.Check
                    type="checkbox"
                    id="autoplayPreviews"
                    label="Autoplay previews while browsing on all devices."
                    className="small d-flex align-items-center gap-2"
                    defaultChecked
                  />
                </div>
              </Col>

              <Col md={1} className="d-none d-md-block"></Col>
            </Row>

            <hr className="opacity-10 mt-4 mb-5" />

            <div className="d-flex flex-wrap gap-3">
              <Button variant="light" className="px-4 fw-bold">
                SAVE
              </Button>
              <Button
                variant="outline-secondary"
                className="px-4 border-secondary"
              >
                CANCEL
              </Button>
              <Button
                variant="outline-secondary"
                className="px-4 border-secondary"
              >
                DELETE PROFILE
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    )
  }
}

export default NetflixAccount
