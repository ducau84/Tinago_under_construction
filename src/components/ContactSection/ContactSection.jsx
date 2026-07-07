import "./ContactSection.css";

import CompanyCard from "../CompanyCard/CompanyCard";

import tinago from "../../assets/logos/tinago.png";
import lodeseba from "../../assets/logos/lodeseba.png";

export default function ContactSection(){

    return(

        <section className="contact">

            <div className="container">

                <h2>Contacto</h2>

                <p>
                    Nuestro equipo continúa disponible para consultas y asesoramiento.
                </p>

                <div className="contactGrid">

                    <CompanyCard
                        logo={tinago}
                        company="Tinago"
                        person="Pablo Monjez"
                        whatsapp="5492926493516"
                        facebook="https://www.facebook.com/tinagoab/"
                        instagram="https://www.instagram.com/tinagoab/"
                        variant="cattle"
                    />

                    <CompanyCard
                        logo={lodeseba}
                        company="Lodeseba"
                        person="Damián Frank"
                        whatsapp="5492926492276"
                        variant="pigs"
                    />

                </div>

            </div>

        </section>

    );

}
