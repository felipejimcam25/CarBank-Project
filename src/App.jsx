import { useState } from "react";
import { cars as initialCars } from "./mocks/cars.json";
import { Products } from './components/Cars.jsx';
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";


function useFilters () {
  const [ filters, setFilters ] = useState({
    brand: 'all',
    minPrice: 0,
  })


  const filterProducts = (products) => {
    return products.filter(car => {
      return (
        car.price >= filters.minPrice && (
          filters.brand === 'all' || car.brand.toLowerCase() === filters.brand.toLowerCase()
        )
      )
    })
  }

  return {
    filterProducts,
    setFilters
  }
}



function App() {

  const [ cars ] = useState(initialCars);
  const { filterProducts, setFilters } = useFilters();

  const filteredProducts = filterProducts(cars);
  return (
    <>
      <Header changeFilters={setFilters} />
      <Products products={filteredProducts} />
      <Footer />

    </>
  )
}

export default App
