import { createContext, useReducer } from 'react'

export const BookingContext = createContext()

//початковий стан
const initialState = {
    selectedEvent: null,      
    selectedSeats: [],        
    cartItems: [],            
    showConfirmation: false,  
}


function bookingReducer(state, action) {
    switch (action.type) {
        //вибір події
        case 'SELECT_EVENT':
            return {
                ...state,
                selectedEvent: action.payload,
                selectedSeats: [],
            }

        //вибір місця 
        case 'SELECT_SEAT': {
            if (!state.selectedEvent) return state

            const seat = action.payload
            const isAlreadySelected = state.selectedSeats.some((s) => s.id === seat.id)

            if (isAlreadySelected) {
                //видалити місце з вибору
                return {
                    ...state,
                    selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id),
                }
            } else {
                //додати місце до вибору, якщо доступне
                if (seat.available) {
                    return {
                        ...state,
                        selectedSeats: [...state.selectedSeats, { ...seat, eventId: state.selectedEvent.id }],
                    }
                }
            }
            return state
        }

        //додавання до кошика
        case 'ADD_TO_CART': {
            if (state.selectedSeats.length === 0) return state

            const newCartItems = state.selectedSeats.map((seat) => ({
                id: `${state.selectedEvent.id}-${seat.id}`,
                eventId: state.selectedEvent.id,
                eventTitle: state.selectedEvent.title,
                seatId: seat.id,
                row: seat.row,
                number: seat.number,
                price: seat.price,
                date: state.selectedEvent.date,
                time: state.selectedEvent.time,
            }))

            return {
                ...state,
                cartItems: [...state.cartItems, ...newCartItems],
                selectedSeats: [],
                selectedEvent: null,
            }
        }

        //видалення з кошика 
        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cartItems: state.cartItems.filter((item) => item.id !== action.payload),
            }

        //підтвердження бронювання 
        case 'CONFIRM_BOOKING':
            return {
                ...state,
                showConfirmation: true,
            }

        //скидання бронювання 
        case 'RESET_BOOKING':
            return {
                ...state,
                cartItems: [],
                showConfirmation: false,
            }

        default:
            return state
    }
}

export function BookingProvider({ children }) {
    const [state, dispatch] = useReducer(bookingReducer, initialState)

    return (
        <BookingContext.Provider value={{ state, dispatch }}>
            {children}
        </BookingContext.Provider>
    )
}