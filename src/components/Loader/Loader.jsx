import "./Loader.css";

import tinago from "../../assets/logos/tinago.png";

export default function Loader(){

    return(

        <div className="loader">

            <img
                src={tinago}
                alt="Tinago"
            />

            <div className="spinner"/>

        </div>

    );

}