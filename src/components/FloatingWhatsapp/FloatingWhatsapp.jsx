import "./FloatingWhatsapp.css";

import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsapp(){

    return(

        <a

            className="floatingWhatsapp"

            href="https://wa.me/5492926493516"

            target="_blank"

            rel="noopener noreferrer"

            aria-label="WhatsApp"

        >

            <FaWhatsapp/>

        </a>

    );

}