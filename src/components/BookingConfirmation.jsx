import React from 'react'

const BookingConfirmation = ({ items, onNewBooking }) => {
    const total = items.reduce((sum, item) => sum + item.price, 0)

    return (
        <section className="booking-confirmation">
            <h2>Бронювання підтверджено!</h2>
            <div className="confirmation-message">
                <p>Дякуємо за ваше бронювання. Ваші квитки заброньовано.</p>
            </div>

            <div className="booking-details">
                <h3>Деталі бронювання</h3>
                <div className="booking-items">
                    {items.map((item) => (
                        <div key={item.id} className="booking-item">
                            <h4>{item.eventTitle}</h4>
                            <p>
                                Дата: {new Date(item.date).toLocaleDateString()} о {item.time}
                            </p>
                            <p>
                                Місце: Ряд {item.row}, Номер {item.number}
                            </p>
                            <p>Ціна: ${item.price}</p>
                        </div>
                    ))}
                </div>

                <div className="total-amount">
                    <h3>Всього: ${total}</h3>
                </div>
            </div>

            <button className="new-booking-btn" onClick={onNewBooking}>
                Забронювати нові квитки
            </button>
        </section>
    )
}

export default BookingConfirmation
