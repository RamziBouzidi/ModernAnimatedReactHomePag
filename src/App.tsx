import { useState } from 'react'

import './App.css'
import DarkVeil from './DarkVeil.jsx';
import TextType from './TextType.jsx';
import anb from './assets/anb.png'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div >
      
      <div className='container'>
        <DarkVeil className="background" style={{position:'absolute'}}>




          



          




        </DarkVeil>

            <div className='topBar' >
              <img src={anb} className='box1' style={{height:'30px'}} ></img>
              <div className='box2'>1</div>
               <div className='box2'>2</div>
      
               </div>
    
              <div>

    

     </div>
        
      
    
        

    
 
  

     </div>

    </div>
  )
}

export default App
