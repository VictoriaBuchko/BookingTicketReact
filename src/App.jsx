import { useContext } from 'react'
import { BookingProvider, BookingContext } from './BookingContext'
import EventList from './components/EventList'
import SeatSelection from './components/SeatSelection'
import Cart from './components/Cart'
import BookingConfirmation from './components/BookingConfirmation'

function AppContent() {
    const { state, dispatch } = useContext(BookingContext)

    const events = [
        {
            id: 1,
            title: 'Концерт: Рок-група',
            date: '2023-12-15',
            time: '20:00',
            location: 'Велика Арена',
            price: 50,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 64 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 8) + 1,
                number: (i % 8) + 1,
                available: Math.random() > 0.3,
                price: 50,
            })),
        },
        {
            id: 2,
            title: 'Фільм: Герой бойовика',
            date: '2023-12-16',
            time: '19:30',
            location: 'Кіно Сіті',
            price: 12,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 48 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 8) + 1,
                number: (i % 8) + 1,
                available: Math.random() > 0.3,
                price: 12,
            })),
        },
        {
            id: 3,
            title: "Театр: Класична п'єса",
            date: '2023-12-17',
            time: '18:00',
            location: 'Королівський театр',
            price: 35,
            image: 'https://placehold.co/300x200',
            seats: Array.from({ length: 100 }, (_, i) => ({
                id: i + 1,
                row: Math.floor(i / 10) + 1,
                number: (i % 10) + 1,
                available: Math.random() > 0.3,
                price: 35,
            })),
        },
    ]

    //обробка вибору події 
    const handleEventSelect = (event) => {
        dispatch({ type: 'SELECT_EVENT', payload: event })
    }

    //ообробка вибору місця
    const handleSeatSelect = (seat) => {
        dispatch({ type: 'SELECT_SEAT', payload: seat })
    }

    //додавання вибраних місць до кошика 
    const addToCart = () => {
        dispatch({ type: 'ADD_TO_CART' })
    }

    //видалення елемента з кошика 
    const removeFromCart = (itemId) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: itemId })
    }

    //підтвердження бронювання
    const confirmBooking = () => {
        dispatch({ type: 'CONFIRM_BOOKING' })
    }

    //скидання процесу бронювання 
    const resetBooking = () => {
        dispatch({ type: 'RESET_BOOKING' })
    }

    return (
        <div className="app">
            <header>
                <h1>Система бронювання квитків</h1>
            </header>

            <main>
                {!state.selectedEvent && !state.showConfirmation && (
                    <EventList events={events} onEventSelect={handleEventSelect} />
                )}

                {state.selectedEvent && !state.showConfirmation && (
                    <SeatSelection
                        event={state.selectedEvent}
                        selectedSeats={state.selectedSeats}
                        onSeatSelect={handleSeatSelect}
                        onBack={() => dispatch({ type: 'SELECT_EVENT', payload: null })}
                        onAddToCart={addToCart}
                        canAddToCart={state.selectedSeats.length > 0}
                    />
                )}

                {state.cartItems.length > 0 && !state.showConfirmation && (
                    <Cart items={state.cartItems} onRemoveItem={removeFromCart} onConfirmBooking={confirmBooking} />
                )}

                {state.showConfirmation && <BookingConfirmation items={state.cartItems} onNewBooking={resetBooking} />}
            </main>
        </div>
    )
}

function App() {
    return (
        <BookingProvider>
            <AppContent />
        </BookingProvider>
    )
}

export default App