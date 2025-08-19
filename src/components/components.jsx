import { useState } from "react";

export default function Section({section}) {
  const [submited, setSubmited] = useState(false);



  return (
    <>
    <h1>{section}</h1>
    <Content 
    isSubmited= {submited}
    submit= {() => setSubmited(!submited)}
    />
    </>
  )
}

function Content({isSubmited ,submit}) {
    
    const [value, setValue] = useState("");


    if(isSubmited) {
        return (
            <>
     <p>{value}</p>
    <button onClick={submit}>edit</button>
            </>
        )
    }

    if(!isSubmited) {
        return (
            <>
            <textarea type="text" 
            value={value} 
            onChange={(event) => setValue(event.target.value)} />
            <button onClick={submit}>submit</button>
            </>
        )
    }
}

