import { Filters } from "./Filters.jsx";

export function Header ({ changeFilters }) {

    return (
        <header>
            <h1>CarBank Shop</h1>

            <Filters onChange={changeFilters} />
        </header>
    )

}