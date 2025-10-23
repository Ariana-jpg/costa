import "./gato.css";

function Gato() {
  return (
    <nav
      className="navbar"
      data-aos="fade-down"
      data-aos-easing="linear"
      data-aos-duration="1500"
    >
      <div className="container">
        <div className="brand">
          <img
            src="./public/logo.png"
            alt="Logo Costa del Perú"
            className="logo"
          />
          <span>Costa del Perú</span>
        </div>
        <ul className="nav-links">
          <li>
            <a href="../index.html" className="nav-link">
              Inicio
            </a>
          </li>
          <li>
            <a href="costa.html" className="nav-link active">
              Costa
            </a>
          </li>
          <li>
            <a href="sierra.html" className="nav-link">
              Sierra
            </a>
          </li>
          <li>
            <a href="selva.html" className="nav-link">
              Selva
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" href="#nosotras">
              Nosotras
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Gato;
