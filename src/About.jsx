import React from 'react'
import line from './assets/separatorBlack1.png'

export default function About() {
  return (
    <div className='out'><h2 className='abo'>ABOUT ME</h2>
    <p className='nul'>Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.</p>
    <div className='exple'>EXPLORE</div>
    <img src={line}></img>
    <div className='whit'>
     <div className='pg'><h4 className='three'>DESIGN</h4>
     <p className='para'>I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.</p></div> 
     <div className='pg'><h4 className='three'>DEVELOPMENT</h4>
     <p className='para'>I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.</p></div>  
     </div>
    <div className='four'><h4 className='three'>MAINTENANCE</h4>
     <p className='four1'>I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job.</p></div>
    <img src={line}></img>
    </div>
  )
}
