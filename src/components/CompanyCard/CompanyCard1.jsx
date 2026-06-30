import "./CompanyCard.css";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram
} from "react-icons/fa";

export default function CompanyCard1({
  logo,
  company,
  person,
  whatsapp,
  facebook,
  instagram
}) {

  return (

    <article className="companyCard1">

      <img
        src={logo}
        alt={company}
        className="companyLogo"
      />

      <h3 className="person">{person}</h3>

      <a
        href={`https://wa.me/${whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsappButton"
      >
        <FaWhatsapp />
        Contactar por WhatsApp
      </a>

      {(facebook || instagram) && (

        <div className="socialLinks">

          {facebook && (

            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>

          )}

          {instagram && (

            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

          )}

        </div>

      )}

    </article>

  );

}