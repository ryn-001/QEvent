"use client";

import EventCard from "@/components/EventCard"; 
import axios from "axios";
import {useState,useEffect} from "react";

function Events(){
    const [events,setEvents] = useState([]);
    
    useEffect(() => {
        const getApi = async () => {
            try{
                const res = await axios.get("https://qevent-backend.labs.crio.do/artists");
                setEvents(res.data);
            }catch(e){
                console.error("An error occured : " + e.message);
            }
        }

        getApi();
    }, [])

    return <div className="events flex flex-wrap justify-center gap-6 p-4">
        {events.map((ele,idx) => <EventCard key={idx} eventData={ele}/>)}
    </div>
}

export default Events;