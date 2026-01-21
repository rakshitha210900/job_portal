import{useEffect,useState} from "react";
function Landing() {
    const [choices,setChoices]=useState([]);
    const[loading,setloading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/choices/")
        .then(res => {
        if(!res.ok)throw new Error("Network response was not ok");
        return res.json();
    },)
    .then(data => {
        setChoices(data);
        setloading(false);
    })
    .catch(err => {
        console.error("Error fetching choices:",err);
        setError(err.message);
        setloading(false);
    });
},[]);
if(loading) return <p>Loading..</p>;
if(error) return <p> Error:{error}</p>;
return(

        <div style={{padding:"2rem",fontFamily:"Arial,sans-serif"}}>

     <h2>Why to choose Job Portal?</h2>
     <div>
        {choices.map(choice => (
     <div
            key={choice.id}
            style={{
                padding:"1rem",
                margin:"0.5rem 0",
                border:"1px solid #ccc",
                borderRadius:"5px",
                backgroundColor:"#fffff",
                color:"#00000"
                
            }}
            >
                {choice.title}
                
            
            
        </div>
    ))}
</div>
</div>
);
}
export default Landing;