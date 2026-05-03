import { Component } from "react"
import { Container, Row, Col, Button, Image } from "react-bootstrap"

class NetflixSettings extends Component {
  render() {
    return (
      <Container fluid className="bg-white text-dark py-5 px-4 px-lg-5">
        <h1 className="display-6 mb-4 fw-semibold">Account</h1>
        <hr className="mb-0" />

        <section className="py-4">
          <Row>
            <Col md={4}>
              <h5 className="text-secondary opacity-50 fs-5">
                MEMBERSHIP & BILLING
              </h5>
              <Button
                variant="light"
                className="border shadow-sm px-4 mt-2 py-2 mb-4"
              >
                Cancel Membership
              </Button>
            </Col>
            <Col md={8}>
              <Row className="mb-1">
                <Col md={6}>
                  <p className="mb-0 fw-bold">student@strive.school</p>
                </Col>
                <Col md={6} className="text-md-end">
                  <a
                    href="#change-email"
                    className="d-block text-decoration-none"
                  >
                    Change account email
                  </a>
                </Col>
              </Row>
              <Row className="mb-1">
                <Col md={6}>
                  <p className="mb-0 text-secondary opacity-50">
                    Password: ********
                  </p>
                </Col>
                <Col md={6} className="text-md-end">
                  <a
                    href="#change-password"
                    className="d-block text-decoration-none"
                  >
                    Change password
                  </a>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <p className="mb-0 text-secondary opacity-50">
                    Phone: 321 044 1279
                  </p>
                </Col>
                <Col md={6} className="text-md-end">
                  <a
                    href="#change-phone"
                    className="d-block text-decoration-none"
                  >
                    Change phone number
                  </a>
                </Col>
              </Row>

              <hr />

              <Row>
                <Col md={6}>
                  <div className="d-flex align-items-center">
                    <i className="bi bi-paypal me-1"></i>
                    <p className="mb-0 fw-bold fst-italic d-none d-lg-inline-block">
                      PayPal
                    </p>
                    <p className="fw-bold ms-lg-2 d-inline-block mb-1">
                      admin@strive.school
                    </p>
                  </div>
                </Col>
                <Col md={6} className="text-md-end">
                  <a
                    href="#update-payment"
                    className="d-block text-decoration-none mb-1"
                  >
                    Update payment info
                  </a>
                  <a
                    href="#billing-details"
                    className="d-block text-decoration-none"
                  >
                    Billing details
                  </a>
                </Col>
              </Row>

              <hr />

              <div className="text-md-end">
                <a href="#redeem" className="d-block text-decoration-none mb-1">
                  Redeem gift card or promo code
                </a>
                <a
                  href="#buy-gift-cards"
                  className="d-block text-decoration-none"
                >
                  Where to buy gift cards
                </a>
              </div>
            </Col>
          </Row>
        </section>

        <hr className="m-0" />

        <section className="py-4">
          <Row>
            <Col md={4}>
              <h5 className="text-secondary opacity-50 fs-5 mb-2 mb-md-0">
                PLAN DETAILS
              </h5>
            </Col>
            <Col md={8}>
              <Row>
                <Col md={6}>
                  <p className="fw-bold d-inline-block m-0">Premium</p>
                  <span className="d-inline-block border border-black border-2 rounded-1 text-dark ms-2 px-1 py-0 lh-1 m-0 fw-bold">
                    ULTRA HD
                  </span>
                </Col>
                <Col md={6} className="text-md-end">
                  <a href="#change-plan" className="text-decoration-none">
                    Change plan
                  </a>
                </Col>
              </Row>
            </Col>
          </Row>
        </section>

        <hr className="m-0" />

        <section className="py-4">
          <Row>
            <Col md={4}>
              <h5 className="text-secondary opacity-50 fs-5">SETTINGS</h5>
            </Col>
            <Col md={8}>
              <div className="d-flex flex-column gap-2">
                <a href="#parental" className="text-decoration-none">
                  Parental controls
                </a>
                <a href="#test" className="text-decoration-none">
                  Test participation
                </a>
                <a href="#manage-devices" className="text-decoration-none">
                  Manage download devices
                </a>
                <a href="#activate" className="text-decoration-none">
                  Activate a device
                </a>
                <a href="#activity" className="text-decoration-none">
                  Recent device streaming activity
                </a>
                <a href="#sign-out" className="text-decoration-none">
                  Sign out of all devices
                </a>
              </div>
            </Col>
          </Row>
        </section>

        <hr className="m-0" />

        <section className="py-4">
          <Row>
            <Col md={4}>
              <h5 className="text-secondary opacity-50 fs-5">MY PROFILE</h5>
            </Col>
            <Col md={8}>
              <Row className="mb-3">
                <Col md={6} className="d-flex align-items-center mb-2 mb-md-0">
                  <Image
                    src="./images/avatar.png"
                    alt="profile"
                    width="40"
                    className="me-3"
                  />
                  <p className="fw-bold m-0">Strive Student</p>
                </Col>
                <Col md={6} className="text-md-end">
                  <a
                    href="#manage-profiles"
                    className="d-block text-decoration-none mb-1"
                  >
                    Manage profiles
                  </a>
                  <a
                    href="#profile-email"
                    className="d-block text-decoration-none"
                  >
                    Add profile email
                  </a>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <a
                    href="#language"
                    className="text-decoration-none d-block mb-1"
                  >
                    Language
                  </a>
                  <a
                    href="#playback"
                    className="text-decoration-none d-block mb-1"
                  >
                    Playback settings
                  </a>
                  <a
                    href="#subtitle"
                    className="text-decoration-none d-block mb-1"
                  >
                    Subtitle appearance
                  </a>
                </Col>
                <Col md={6}>
                  <a
                    href="#viewing"
                    className="text-decoration-none d-block mb-1"
                  >
                    Viewing activity
                  </a>
                  <a
                    href="#ratings"
                    className="text-decoration-none d-block mb-1"
                  >
                    Ratings
                  </a>
                </Col>
              </Row>
            </Col>
          </Row>
        </section>
      </Container>
    )
  }
}

export default NetflixSettings
