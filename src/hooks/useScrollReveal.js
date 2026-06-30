import { useEffect } from "react";

export default function useScrollReveal(){

    useEffect(()=>{

        const elements=document.querySelectorAll("[data-reveal]");

        const observer=new IntersectionObserver(entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("revealed");

                }

            });

        },{

            threshold:.15

        });

        elements.forEach(element=>observer.observe(element));

        return()=>observer.disconnect();

    },[]);

}