import React from 'react'
import {Bookmark} from "lucide-react"


 function Card(props) {
    console.log(props.company);
    
  return (
     <div className="card">
     <div>
       <div className="top">
        <img src="https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg"/>
        <button>save <Bookmark size={12}/></button>
      </div>
      <div className="center">
      <h3>{props.company} <span>{props.datePosted}</span></h3>
      <h2>{props.post}</h2>
      <div className="tag">
        <h4>{props.tag1}</h4>
        <h4>{props.tag2}</h4>
      </div>
      </div>
     </div>
      <div className="bottom">
      <div>
      <h3>{props.pay}</h3>
      <p>{props.brandLogo}</p>
   </div>
        <button>Apply now</button>

      </div>
     </div>
  )
}

export default Card
