// App.js
import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "react-big-calendar/lib/css/react-big-calendar.css";
import moment from "moment";
import Modal from "react-modal";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const categories = ["All", "To Do", "In Progress", "Review", "Completed"];

const MyCalendar = () => {
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: categories[1],
    start: null,
    end: null,
  });

  const openAddModal = ({ start, end }) => {
    setFormData({ title: "", category: categories[1], start, end });
    setSelectedEvent(null);
    setModalOpen(true);
  };

  const openEditModal = (event) => {
    setFormData({ ...event });
    setSelectedEvent(event);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (selectedEvent) {
      // Edit existing
      const updatedEvents = events.map((evt) =>
        evt.id === selectedEvent.id ? { ...formData } : evt
      );
      setEvents(updatedEvents);
    } else {
      // Add new
      const newEvent = { ...formData, id: Date.now() };
      setEvents([...events, newEvent]);
    }
    setModalOpen(false);
  };

  const handleEventDrop = ({ event, start, end, allDay }) => {
    const updatedEvent = { ...event, start, end, allDay };
    const updatedEvents = events.map((evt) =>
      evt.id === event.id ? updatedEvent : evt
    );
    setEvents(updatedEvents);
  };
  const handleEventResize = ({ event, start, end, allDay }) => {
    const updatedEvent = { ...event, start, end, allDay };
    const updatedEvents = events.map((evt) =>
      evt.id === event.id ? updatedEvent : evt
    );
    setEvents(updatedEvents);
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  return (
    <div className="main-calendar-wrapper">
      <div className="main-calendar-filters">
        <input
          name="serachText"
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        //   className="search-text"
          style={{marginRight: "10px", padding: "5px"}}
        />
        <select
          id="selectCat"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        //   className="cat-dropdown"
          style={{padding: "5px"}}
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <DnDCalendar
        localizer={localizer}
        events={filteredEvents}
        onEventDrop={handleEventDrop}
        onEventResize={handleEventResize}
        resizable
        draggableAccessor={() => true}
        selectable
        onSelectSlot={openAddModal}
        onSelectEvent={openEditModal}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "90vh" }}
      />

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        contentLabel="Create Task"
        ariaHideApp={false}
        style={{
          position: "absolute",
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: "999",
          },
          content: {
            top: "30%",
            left: "30%",
            right: "30%",
            bottom: "30%",
            padding: "20px",
            borderRadius: "10px",
          },
        }}
      >
        <h2>{selectedEvent ? "Edit Task" : "Add Task"}</h2>
        <input
          type="text"
          placeholder="Task Name"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <select
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          style={{ width: "100%", marginBottom: "20px" }}
        >
          {categories.map((cat) => {
            if (cat !== "All") {
              return <option key={cat}>{cat}</option>;
            }
          })}
        </select>
        <button onClick={handleSave}>Save</button>
        <button
          onClick={() => setModalOpen(false)}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      </Modal>
    </div>
  );
};

export default MyCalendar;
