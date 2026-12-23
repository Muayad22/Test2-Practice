import { useState } from "react";
import { useDispatch } from "react-redux";
import { Input,Button, Container } from "reactstrap";
import { addBook } from "../features/BookSlice";


const AddBooks = ()=>{
    //let [postMsg,setPostMsg]=useState("");
    let [bname,setBname]= useState("")
    let [bauthor,setBauthor]= useState("")
    let [pubdate,setpubdate]= useState("")
    let [location,setLocation]= useState(null)
    let [error,setError]= useState("")

    const dispatch = useDispatch()
    const handleAdd=async()=>{
        const bdata={name:bname,author:bauthor,pubdate:pubdate,lat:location?.lat ?? null,lng:location?.lng ?? null}
        dispatch(addBook(bdata));
        setBname("")
        setBauthor("")
        setpubdate("")
        setLocation("")
        setError("")
    }
    const handleLocation=()=>{
        setError("")
        if(!navigator.geolocation){
            setError("Your Browser doesn't support this")
            return;
        }
        navigator.geolocation.getCurrentPosition((position)=>{
            setLocation({lat:position.coords.latitude,lng:position.coords.longitude})
            setError("Location set succesfully")
        },
        ()=>{
            setError("Unable to get location please allow location access")
            setLocation({lat:23.580395942002625,lng:58.43286636759768})
        },
        {
            timeout:10000,enableHighAccuracy:true
        }
        )
    }   
    return (
        <Container className="container-center">
        <div>
            <div>
                Enter Book Name<br/>
                <Input type="text"
                    value={bname} onChange={(e)=>setBname(e.target.value)}/>
            </div>
            <div>
                Enter Book author<br/>
                <Input type="text"
                    value={bauthor} onChange={(e)=>setBauthor(e.target.value)}/>
            </div>
            <div>
                Enter Book Publish Date<br/>
                <Input type="text"
                    value={pubdate} onChange={(e)=>setpubdate(e.target.value)}/>
            </div>
            <div>
                <Button onClick={handleLocation}>Set current location </Button><br/>
                <span>{error}</span>
            </div>
            <div>
                <Button onClick={handleAdd}>ADD</Button>
            </div>
       </div>
        </Container>
        
    )
}

export default AddBooks;


const handleAdd1 = async()=>{
    setError("")
    if(!navigator.geolocation){
        setError("browser doesn't support this")
        return;
    }
    navigator.geolocation.getCurrentPosition((position)=>{
        setLocation({lat:position.coords.latitude,lng:position.coords.longitude})
    },
    ()=>{
        setError("location is disabled");
        setLocation({lat:123,lng:321})
    },
    {
        timeout:10000,enableHighAccuracy:true
    }

    )
}


/*

            <div>
                Enter latitude<br/>
                <Input type="number"
                    value={lat} onChange={(e)=>setlat(e.target.value)}/>
            </div>
            <div>
                Enter longitude<br/>
                <Input type="number"
                    value={lng} onChange={(e)=>setlng(e.target.value)}/><br/>
            </div>

*/