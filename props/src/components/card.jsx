import React from 'react'

const Card = (props)=> {
  return (
    <div className='card'>
        <img src="https://imgs.search.brave.com/5p44J4VjwtmFLCg3PRIPxrXTz1LfoD3ROPSNEwU1CBM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE1/MzY1NzIyMS9waG90/by9tYW4tcGF5cy13/aXRoLWEtY2FyZC1p/bi1hLWNhZmUuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPUph/RFBSQUVrTVZ3VXpN/czlJWU9BLTk2LWdk/V0lIclJpYXpOSDBV/dmxsSUk9"></img>
        <h1>Hello {props.user}</h1>
        <p>
            Age: {props.age}<br></br>
            DOB: {props.dob}

        </p>
        <button>View Profile</button>

        
      
    </div>
  )
}

export default Card
