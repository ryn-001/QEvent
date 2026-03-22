"use client"
import axios from "axios";
import {useState,useEffect} from "react"
import Tag from "../../components/Tag";

function Tags(){
    const [tags,setTags] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try{
                const res = await axios.get("https://qevent-backend.labs.crio.do/tags");
                setTags(res.data);
            }catch(e){
                console.log("An error occured : " + e.message);
            }
        }

        fetchData();
    }, [])

    return <div className="tags flex flex-wrap justify-center gap-6 p-4">
        {tags.map((ele) => <Tag text={ele.name}/>)}
    </div>
}

export default Tags;