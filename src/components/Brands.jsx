import { useEffect, useState } from "react";


export function BrandSelect() {
    const [ brands, setBrands ] = useState([]);

    useEffect(() => {
        async function chargeBrands() {
            try {
                const res = await fetch('/src/mocks/brands.json');
                if(!res.ok) throw new Error('Error Fetching File');

                const data = await res.json();
                setBrands(data.brands);
            }catch (err) {
                console.error(err);
            }
        }

        chargeBrands();
    }, []);
        return (
            <>
            {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
            ))}
            </>
        )
}