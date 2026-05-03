import { Component } from "react"
import {
  Navbar,
  Container,
  Nav,
  NavDropdown,
  Modal,
  Form,
  InputGroup,
} from "react-bootstrap"

class NetflixBar extends Component {
  state = {
    show: false,
  }
  handleClose = () => this.setState({ show: false })
  handleShow = (e) => {
    e.preventDefault()
    this.setState({ show: true })
  }
  render() {
    return (
      <>
        <Navbar expand="lg" bg="dark">
          <Container fluid className="mx-4 mx-lg-5 p-0">
            <div className="d-lg-none w-25">
              <Navbar.Toggle
                aria-controls="basic-navbar-nav"
                className="border-0"
              />
            </div>

            <Navbar.Brand href="#home" className="my-auto lh-none order-lg-1">
              <img
                src="./images/netflix_logo.png"
                width="75"
                height="auto"
                className="d-inline-block me-lg-4"
                alt="React Bootstrap logo"
              />
            </Navbar.Brand>
            <div className="d-flex justify-content-end w-25 order-lg-3">
              <Nav className="d-flex flex-row gap-4 gap-lg-0 align-items-center">
                <Nav.Link
                  href="#search"
                  className="d-flex align-items-center lh-none"
                  onClick={this.handleShow}
                >
                  <i className="bi bi-search"></i>
                </Nav.Link>
                <Nav.Link
                  href="#kids"
                  className="d-none d-lg-flex align-items-center lh-none"
                >
                  KIDS
                </Nav.Link>
                <Nav.Link
                  href="#recentlyAdded"
                  className="d-none d-lg-flex align-items-center lh-none"
                >
                  <i className="bi bi-bell-fill"></i>
                </Nav.Link>
                <NavDropdown
                  title={
                    <img src="./images/avatar.png" alt="profile" width="30" />
                  }
                  id="account-nav-dropdown"
                  className="no-arrow"
                  align="end"
                >
                  <NavDropdown.Item href="#action/3.1">
                    Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">
                    Account
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3" className="d-lg-none">
                    Notification
                  </NavDropdown.Item>
                  <NavDropdown.Divider className="d-lg-none" />
                  <NavDropdown.Item href="#action/3.3" className="d-lg-none">
                    KIDS
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#action/3.5">
                    Settings
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </div>

            <Navbar.Collapse id="basic-navbar-nav" className="order-lg-2">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#tvShows">TV Shows</Nav.Link>
                <Nav.Link href="#movies">Movies</Nav.Link>
                <Nav.Link href="#recentlyAdded">Recently Added</Nav.Link>
                <Nav.Link href="#myList">My List</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Modal
          show={this.state.show}
          id="searchModal"
          onHide={this.handleClose}
          animation={false}
        >
          <Modal.Body className="p-2">
            <InputGroup>
              <InputGroup.Text id="basic-addon1">
                <i className="bi bi-search"></i>
              </InputGroup.Text>
              <Form.Control
                id="searchBar"
                autoFocus
                placeholder="Search"
                aria-label="Search"
                aria-describedby="basic-addon1"
                className="bg-dark text-white border-secondary shadow-none"
              />
            </InputGroup>
          </Modal.Body>
        </Modal>
      </>
    )
  }
}

export default NetflixBar
