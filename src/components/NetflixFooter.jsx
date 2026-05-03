import { Component } from "react"
import { Container, Row, Col, Button, Collapse } from "react-bootstrap"

class NetflixFooter extends Component {
  state = {
    open: false,
  }

  render() {
    return (
      <footer className="mt-5 mb-4">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} lg={8}>
              <div className="d-flex mb-4 gap-4 fs-4 justify-content-center justify-content-lg-start">
                <a href="#" className="text-secondary">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="text-secondary">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="text-secondary">
                  <i className="bi bi-twitter-x"></i>
                </a>
                <a href="#" className="text-secondary">
                  <i className="bi bi-youtube"></i>
                </a>
              </div>

              <div className="d-lg-none text-center">
                <Button
                  variant="outline-secondary"
                  className="mb-3"
                  onClick={() => this.setState({ open: !this.state.open })}
                  aria-controls="footer-collapse-links"
                  aria-expanded={this.state.open}
                >
                  <span className="me-2">Utilities</span>
                  <i
                    className={`bi bi-chevron-${this.state.open ? "up" : "down"}`}
                  ></i>
                </Button>
              </div>

              <div className="d-none d-lg-block">
                <FooterLinksGrid />
              </div>

              <Collapse in={this.state.open} className="d-lg-none">
                <div id="footer-collapse-links">
                  <FooterLinksGrid />
                </div>
              </Collapse>

              <div className="text-center text-lg-start mt-3">
                <Button
                  variant="outline-secondary"
                  className="mb-3 px-2 rounded-0 btn-sm"
                >
                  Service Code
                </Button>
                <div className="text-secondary" style={{ fontSize: "0.7em" }}>
                  &copy; 1997-2026 Netflix, Inc.
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    )
  }
}

const FooterLinksGrid = () => (
  <Row className="row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 mb-4">
    <Col>
      <ul className="list-unstyled text-center text-lg-start">
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Audio and Subtitles
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Media Center
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Privacy
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Contact Us
          </a>
        </li>
      </ul>
    </Col>
    <Col>
      <ul className="list-unstyled text-center text-lg-start">
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Audio Description
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Investor Relations
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Legal Notices
          </a>
        </li>
      </ul>
    </Col>
    <Col>
      <ul className="list-unstyled text-center text-lg-start">
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Help Center
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Jobs
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Cookie Preferences
          </a>
        </li>
      </ul>
    </Col>
    <Col>
      <ul className="list-unstyled text-center text-lg-start">
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Gift Cards
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Terms of Use
          </a>
        </li>
        <li>
          <a href="#" className="nav-link p-0 mb-2 text-secondary">
            Corporate Information
          </a>
        </li>
      </ul>
    </Col>
  </Row>
)

export default NetflixFooter
