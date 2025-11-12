import React from 'react'

const EventList = ({ events, onEventSelect }) => {
    return (
        <section className="event-list">
            <h2>Доступні події</h2>
            <div className="events-grid">
                {events.map((event) => (
                    <div key={event.id} className="event-card">
                        <img src={event.image} alt={event.title} />
                        <div className="event-info">
                            <h3>{event.title}</h3>
                            <p className="event-date">
                                {new Date(event.date).toLocaleDateString()} о {event.time}
                            </p>
                            <p className="event-location">{event.location}</p>
                            <p className="event-price">${event.price} за квиток</p>
                            <button className="select-event-btn" onClick={() => onEventSelect(event)}>
                                Вибрати подію
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default EventList
