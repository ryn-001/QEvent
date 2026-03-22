"use client";

import EventCard from "../../components/EventCard"; 
import axios from "axios";
import { useState, useEffect, Suspense } from "react"; 
import { useSearchParams } from "next/navigation";

function EventsList() {
  const [events, setEvents] = useState([]);
  const searchParams = useSearchParams();

  const artist = searchParams.get("artist") || "";
  const tag = searchParams.get("tag") || "";

  let filteredEvents = events;

  if (artist) {
    filteredEvents = events.filter(
      (event) =>
        event.artist?.toLowerCase().trim() ===
        artist.toLowerCase().trim()
    );
  } else if (tag) {
    filteredEvents = events.filter(
      (event) =>
        event.tags?.some(
          (t) => t.toLowerCase() === tag.toLowerCase()
        )
    );
  }

  useEffect(() => {
    const getApi = async () => {
      try {
        const res = await axios.get(
          "https://qevent-backend.labs.crio.do/events"
        );
        setEvents(res.data);
      } catch (e) {
        console.error("An error occurred : " + e.message);
      }
    };

    getApi();
  }, []);

  return (
    <div className="events flex flex-wrap justify-center gap-6 p-4">
      {filteredEvents.map((event, index) => (
        <EventCard key={index} eventData={event} />
      ))}
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="text-center p-10">Loading events...</div>}>
      <EventsList />
    </Suspense>
  );
}