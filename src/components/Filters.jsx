import { useState, useId } from 'react'
import { BrandSelect } from './Brands';
import './Filters.css'

export function Filters ({ onChange }) {

    const [ minPrice, setMinPrice ] = useState(0);
    //AQUI DEFINO QUE EL ID DE ESTOS ELEMENTOS SIEMPRE VA A SER EL MISMO PARA ESO UTILIZO EL useId, EL USEID NO SE PUEDE UTILIZAR COMO KEY DE UN ELEMENTO PORQUE DARIA PROBEMAS
    const minPriceFilterId = useId();
    const brandFilterId = useId();


    const handleChangeMinPrice = (event) => {
        setMinPrice(event.target.value);
        onChange(prevState => ({
            ...prevState,
            minPrice: event.target.value
        }))
    }

    const handleChangeBrand = (event) => {
        onChange(prevState => ({
            ...prevState,
            brand: event.target.value
        }))
    }

    return (
    <section className="filters">
        <div>
            <label htmlFor={minPriceFilterId}>Minimun Price:</label>
            <input type="range" id={minPriceFilterId} min='0' max='200000' onChange={handleChangeMinPrice} />
            <span>${minPrice}</span>
        </div>

        <div>
            <label htmlFor={brandFilterId}>Brand:</label>
            <select id={brandFilterId} onChange={handleChangeBrand}>
                <option value="all">Select a brand</option>
                <BrandSelect />
            </select>
        </div>

    </section>
    )
}