"use client";
import ArtistCard from "../../components/ArtistCard";
import { useState,useEffect } from "react";
import axios from "axios";

function Artists(){

    const  [artists,setArtists] = useState([]);
    useEffect(() => {

        const getData = async () => {
            try{    
                const res = await axios.get("https://qevent-backend.labs.crio.do/artists");
                setArtists(res.data);
                console.log(artists);
            }catch(e){
                console.log("An error occured : " + e.message);
            }
        }

        getData();
    }, [])


    return <div className="artists flex flex-wrap justify-center gap-6 p-4">
        {artists.map((ele,idx) => <ArtistCard key={idx} artistData={ele}/>)}
    </div>
}

export default Artists;