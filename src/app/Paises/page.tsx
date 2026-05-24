"use client"

import api from "@/api/api"
import Paisecillos from "../Components/Paisecillos"
import { PaisT } from "../Types/PaisT"
import { useEffect, useState } from "react"
import Link from "next/link"

const Paises = () => {
    const [paises, setPaises] = useState<PaisT[]>([]);
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState("");

    const fetchPaises = () => {
        setLoading(true)
        const url = busqueda === "" ? "/all?fields=name" : `/name/${busqueda}`;

        api.get(url).then((e)=>{
            setPaises(e.data);
        })
        .catch((e)=>{
            alert(String(e));
        })
        .finally(()=>{
            setLoading(false);
        })
    }

    useEffect(()=>{
        fetchPaises();
    }, [busqueda])

    return(
        <div>
            <input
            type="text"
            placeholder="Buscar pais"
            value={busqueda}
            onChange={(e)=>{setBusqueda(e.target.value)}}/>

            {loading ? (
                <h1>Loading...</h1>
            ) : (
                <div>
                    {paises && paises.map((e)=>(
                        <Link key={e.name.common} href={`Pais/${e.name.common}`}>
                            <Paisecillos pais={e}/>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Paises;