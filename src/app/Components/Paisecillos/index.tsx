import { PaisT } from "@/app/Types/PaisT";

const Paisecillos = ({pais} : {pais : PaisT}) => {
    return(
        <div>
            <h1>{pais.flag}</h1>
            <h1>{pais.name.common}</h1>
            <h1>{pais.ccn3}</h1>
        </div>
    )
}

export default Paisecillos;