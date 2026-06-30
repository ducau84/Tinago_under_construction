import "./Features.css";

import {
  FaSeedling,
  FaAward,
  FaHandshake,
  FaChartLine
} from "react-icons/fa";

const items = [

  {
    icon:<FaSeedling />,
    title:"Nutrición",
    text:"Soluciones pensadas para maximizar el rendimiento."
  },

  {
    icon:<FaAward />,
    title:"Calidad",
    text:"La empresa TINAGO de Miguel Bonnaterre E Hijos SA tiene certificado su sistema de gestión de calidad por IRAM según norma 9001:2015 con número de registro RI-9000-8741"
  },

  {
    icon:<FaHandshake />,
    title:"Compromiso",
    text:"Acompañamiento permanente al productor."
  },

  {
    icon:<FaChartLine />,
    title:"Asesoramiento",
    text:"Atención personalizada para cada necesidad."
  }

];

export default function Features(){

  return(

    <section className="features">

      <div className="container">

        <div className="featuresGrid">

          {

            items.map((item,index)=>(

              <article
                className="feature"
                key={index}
              >

                <div className="icon">

                  {item.icon}

                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

              </article>

            ))

          }

        </div>

      </div>

    </section>

  );

}