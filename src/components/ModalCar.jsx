import './Modal.css'

export function ModalCar({ car, isOpen, onClose }) {
    if(!isOpen) return null;
    return (
        <div className="modalContainer">
            <div className="closeContainer">
                <button onClick={onClose}>Close</button>
            </div>

            <div className="InfoWrapper">
                <div className="carDemo">
                    <h2>{car.name} <span>{car.year}</span></h2>
                    <img src={car.image} alt={car.name} />
                </div>
                <div className="carDetails">
                    <ul>
                        <li><strong>Engine:</strong> {car.specs.engine}</li>
                        <li><strong>Fuel:</strong> {car.specs.fuel}</li>
                        <li><strong>Horsepower:</strong> {car.specs.horsepower}hp</li>
                        {car?.specs?.range_km && (
                        <li><strong>Range Km:</strong> {car.specs.range_km }Km</li>
                        ) }
                        <li><strong>Drive Train:</strong> {car.specs.drivetrain}</li>
                    </ul>
                </div>
            </div>
            <div class="BuyContainer">
                        
            </div>
        </div>
    )
}