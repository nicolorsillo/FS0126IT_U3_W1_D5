import { Component } from "react"

class Poster extends Component {
  render() {
    return (
      <>
        <div className="position-relative poster-container d-flex align-items-center">
          <a href="#" className="link-light ">
            <img
              src={this.props.poster}
              className="poster rounded"
              alt="poster"
            />
            <i className="bi bi-play-circle position-absolute top-50 start-50 translate-middle btn-play"></i>
          </a>
        </div>
      </>
    )
  }
}

export default Poster
