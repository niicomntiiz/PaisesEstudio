"use client"

import api from "@/api/api"
import { PaisT } from "@/app/Types/PaisT"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const Pais = () => {
    const {id} = useParams();

    const [pais, setPais] = useState<PaisT>();
    const [loading, setLoading] = useState(true);

    const fetchPais = () => {
        try{
            api.get(`/name/${id}`).then((e)=>{
                setPais(e.data[0]);
            }).finally(()=>{
                setLoading(false);
            })
        }catch(e){
            alert(String(e));
        }
    }

    useEffect(()=>{
        fetchPais();
    }, [])

    if(loading){
        return <h1>Loading...</h1>
    }

    if(!pais){
        return <h1>País no encontrado</h1>
    }

    return(
        <div>
            <h1>{pais.flag}</h1>
            <h1>{pais.name.common}</h1>
        </div>
    )
}

export default Pais;