import "./CompanyCard.css";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram
} from "react-icons/fa";

export default function CompanyCard({
  logo,
  company,
  person,
  whatsapp,
  facebook,
  instagram,
  variant = "cattle"
}) {

  return (

    <article className={`companyCard companyCard--${variant}`}>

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

      <div
        className={`socialLinks${facebook || instagram ? "" : " socialLinks--empty"}`}
        aria-hidden={facebook || instagram ? undefined : "true"}
      >

        {facebook && (

          <a
            href={facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Facebook de ${company}`}
          >
            <FaFacebookF />
          </a>

        )}

        {instagram && (

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${company}`}
          >
            <FaInstagram />
          </a>

        )}

      </div>

    </article>

  );

}
