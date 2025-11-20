import './Products.css';
import { AddToCartIcon } from './Icons';
import { ModalCar } from './ModalCar';
import { useState } from 'react';

export function Products ({ products }) {
    const [ isOpen, setIsOpen ] = useState(false);
    const [ selectedCar, setSelectedCar ] = useState(null);

    const openModal = (car) => {
        setSelectedCar(car);
        setIsOpen(true);
    }
    return (
        <main>
            <div className='cardContent'>
                {products.map(car => (
                    <div key={car.id} className='card'>
                        <img className='carImg' src={car.image} alt={car.name} />
                        <div className="carInfo">
                            <div>
                                <h2>{car.name}</h2>
                            </div>
                            <div className='carDetails'>
                                <span><strong>Brand:</strong> {car.brand}</span>
                                <span><strong>Model:</strong> {car.model}</span>
                                <span><strong>Year:</strong> {car.year}</span>
                                <span><strong>Price:</strong> ${car.price}</span>
                            </div>
                            <div className="actions">
                                <button className='showCar' onClick={() => openModal(car)}>Ver</button>
                                <button className='showCar'>Comprar</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <ModalCar
                car={selectedCar}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </main>

    )
}

