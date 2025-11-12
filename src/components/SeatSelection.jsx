import React from 'react'

const SeatSelection = ({ event, selectedSeats, onSeatSelect, onBack, onAddToCart, canAddToCart }) => {
    const seatsByRow = {}
    event.seats.forEach((seat) => {
        if (!seatsByRow[seat.row]) {
            seatsByRow[seat.row] = []
        }
        seatsByRow[seat.row].push(seat)
    })

    const maxRow = Math.max(...event.seats.map((seat) => seat.row))

    return (
        <section className="seat-selection">
            <h2>Оберіть місця для {event.title}</h2>
            <div className="event-details">
                <p>
                    Дата: {new Date(event.date).toLocaleDateString()} о {event.time}
                </p>
                <p>Місце: {event.location}</p>
            </div>

            <div className="screen">ЕКРАН</div>

            <div className="seating-area">
                {Array.from({ length: maxRow }, (_, rowIndex) => {
                    const rowNumber = rowIndex + 1
                    const rowSeats = seatsByRow[rowNumber] || []

                    return (
                        <div key={rowNumber} className="seat-row">
                            <div className="row-label">Ряд {rowNumber}</div>
                            <div className="seats">
                                {rowSeats.map((seat) => {
                                    const isSelected = selectedSeats.some((s) => s.id === seat.id)
                                    const isAvailable = seat.available

                                    return (
                                        <div
                                            key={seat.id}
                                            className={`seat ${isAvailable ? 'available' : 'unavailable'} ${
                                                isSelected ? 'selected' : ''
                                            }`}
                                            onClick={() => isAvailable && onSeatSelect(seat)}
                                        >
                                            {seat.number}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="selection-summary">
                <p>Обрані місця: {selectedSeats.length}</p>
                <p>Всього: ${selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}</p>
            </div>

            <div className="seat-selection-actions">
                <button className="back-btn" onClick={onBack}>
                    Назад до подій
                </button>
                <button
                    className={`add-to-cart-btn ${canAddToCart ? '' : 'disabled'}`}
                    onClick={onAddToCart}
                    disabled={!canAddToCart}
                >
                    Додати до кошика
                </button>
            </div>
        </section>
    )
}

export default SeatSelection
