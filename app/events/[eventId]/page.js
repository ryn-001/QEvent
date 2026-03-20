"use client"
import { useParams } from "next/navigation";
import {useEffect,useState} from "react";
import axios from "axios";

export default function Currentdata(){
    const params = useParams();
    const eventId = params.eventId;

    const [data,setData] = useState({});

    useEffect(() => {
        if (!eventId) return;

        const getData = async () => {
            const res = await axios.get(`https://qevent-backend.labs.crio.do/events/${eventId}`);
            setData(res.data);
        }

        getData();
    }, [])


    return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10 px-4">
      
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-lg p-6">

        <div className="flex justify-center">
          <img
            src={data?.image}
            alt="data"
            className="w-[60%] rounded-md shadow-md"
          />
        </div>

        <div className="mt-6">

          <h1 className="text-4xl font-bold text-yellow-700">
            {data?.name}
          </h1>

          <p className="text-gray-600 mt-1">
            {data?.location}
          </p>
          <p className="text-gray-500">
            {data?.artist}
          </p>

          <div className="flex gap-2 mt-4">
            {data?.tags?.map((tag) => (
              <span
                key={tag}
                className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed">
            {data?.description}
          </p>

          <div className="flex justify-between items-center mt-8">

            <h2 className="text-2xl font-semibold text-green-600">
              ₹{data?.price}
            </h2>

            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md shadow-md">
              Buy Tickets
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}
