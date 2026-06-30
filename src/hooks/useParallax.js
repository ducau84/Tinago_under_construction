import { useEffect } from "react";

export default function useParallax(){

    useEffect(()=>{

        const hero=document.querySelector(".hero");

        if(!hero) return;

        const move=(e)=>{

            const x=(e.clientX/window.innerWidth-.5)*20;

            const y=(e.clientY/window.innerHeight-.5)*20;

            hero.style.backgroundPosition=`calc(50% + ${x}px) calc(50% + ${y}px)`;

        };

        window.addEventListener("mousemove",move);

        return()=>window.removeEventListener("mousemove",move);

    },[]);

}