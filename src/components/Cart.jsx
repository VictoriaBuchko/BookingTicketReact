import React from 'react'

const Cart = ({ items, onRemoveItem, onConfirmBooking }) => {
    const total = items.reduce((sum, item) => sum + item.price, 0)

    return (
        <section className="cart">
            <h2>Ваш кошик</h2>
            {items.length === 0 ? (
                <p>Ваш кошик порожній</p>
            ) : (
                <>
                    <div className="cart-items">
                        {items.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="item-info">
                                    <h4>{item.eventTitle}</h4>
                                    <p>
                                        Дата: {new Date(item.date).toLocaleDateString()} о {item.time}
                                    </p>
                                    <p>
                                        Місце: Ряд {item.row}, Номер {item.number}
                                    </p>
                                    <p>Ціна: ${item.price}</p>
                                </div>
                                <button className="remove-item-btn" onClick={() => onRemoveItem(item.id)}>
                                    Видалити
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Всього: ${total}</h3>
                        <button className="confirm-booking-btn" onClick={onConfirmBooking}>
                            Підтвердити бронювання
                        </button>
                    </div>
                </>
            )}
        </section>
    )
}

export default Cart
