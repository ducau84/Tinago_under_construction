import "./Footer.css";

import tinago from "../../assets/logos/tinagow.png";
import lodeseba from "../../assets/logos/lodesebaw.png";

export default function Footer() {

  return (

    <footer className="footer">

      <div className="container footerContent">

        <div className="footerLogos">

          <img
            src={tinago}
            alt="Tinago"
          />

          <img
            src={lodeseba}
            alt="Lodeseba"
          />

        </div>

        <p>

          Nutrición Animal · Asesoramiento Técnico · Producción Agropecuaria

        </p>

        <small>

          © {new Date().getFullYear()} Tinago · Lodeseba · Todos los derechos reservados.

        </small>

      </div>

    </footer>

  );

}