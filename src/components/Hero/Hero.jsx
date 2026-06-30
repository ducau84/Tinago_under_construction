import "./Hero.css";

import { motion } from "framer-motion";

import tinago from "../../assets/logos/tinagow.png";
import lodeseba from "../../assets/logos/lodesebaw.png";

export default function Hero(){

    return(

        <section className="hero">

            <div className="overlay"/>

            <div className="heroContent">

                <div className="heroLogo">

                <motion.img
                    src={tinago}
                    alt="Tinago"
                    className="heroTinago"
                    initial={{opacity:0,y:-40}}
                    animate={{opacity:1,y:0}}
                    transition={{duration:.8}}
                />

                <motion.img
                    src={lodeseba}
                    alt="Lodeseba"
                    className="heroLodeseba"
                    initial={{opacity:0}}
                    animate={{opacity:1}}
                    transition={{delay:.4}}
                />
                </div>

                <motion.h1
                    initial={{opacity:0,y:30}}
                    animate={{opacity:1,y:0}}
                    transition={{delay:.6}}
                >
                    Muy pronto una nueva
                    <span>experiencia digital.</span>
                </motion.h1>

                <motion.p
                    initial={{opacity:0}}
                    animate={{opacity:1}}
                    transition={{delay:.8}}
                >
                    Estamos desarrollando nuestro nuevo sitio web.
                    Mientras tanto seguimos brindando asesoramiento
                    personalizado a todos nuestros clientes.
                </motion.p>

            </div>

        </section>

    );

}