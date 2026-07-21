import React, { useState } from "react";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [newEvent, setNewEvent] = useState("");

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getMonthDays = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleAddEvent = (date) => {
    if (!newEvent.trim()) return;
    const eventDate = date.toDateString();
    setEvents((prev) => ({
      ...prev,
      [eventDate]: [...(prev[eventDate] || []), newEvent],
    }));
    setNewEvent("");
    setSelectedDate(null);
  };

  const renderCalendarGrid = () => {
    const days = getMonthDays(currentDate.getFullYear(), currentDate.getMonth());
    return days.map((day, index) => {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const eventDate = date.toDateString();
      return (
        <div
          key={index}
          className="calendar-cell"
          onClick={() => day && setSelectedDate(date)}
        >
          <div className="day-number">{day}</div>
          {events[eventDate]?.map((event, idx) => (
            <div key={idx} className="event">
              {event}
            </div>
          ))}
        </div>
      );
    });
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={handlePrevMonth}>&lt;</button>
        <h2>
          {currentDate.toLocaleString("default", { month: "long" })} {currentDate.getFullYear()}
        </h2>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid">
        {daysOfWeek.map((day) => (
          <div key={day} className="calendar-cell header">
            {day}
          </div>
        ))}
        {renderCalendarGrid()}
      </div>
      {selectedDate && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add Event for {selectedDate.toDateString()}</h3>
            <input
              type="text"
              value={newEvent}
              onChange={(e) => setNewEvent(e.target.value)}
              placeholder="Event Name"
            />
            <button onClick={() => handleAddEvent(selectedDate)}>Add Event</button>
            <button onClick={() => setSelectedDate(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
