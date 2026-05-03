import { useState } from "react"
import img from './assets/3.svg'
import img1 from './assets/4.svg'
import coin from './assets/coin.svg'
import i1 from './assets/i1.svg'
import i2 from './assets/i2.svg'
import i3 from './assets/i3.svg'
import './App.css'
import power from './assets/power.svg'
import exchange from './assets/exchange.svg'
import last from './assets/last.svg'

function App() {

  const [count, setCount] = useState(0)
  const [show, setShow] = useState(false)
  const [show1, setShow1] = useState(false)
  const [show2, setShow2] = useState(false)


  return (
    <div className="box">
      <h3>Hamster Kombat</h3>
      <img className="img1" src={img1} alt="" 
      onClick={()=> {
        setShow2(true)
      }}
      />
      {
        show2 && (
          <div className="ota1">

          <button onClick={() => (
            setShow2(false)
          )} className="btnX">X</button>
<div className="last">

          <img className="last1" src={last} alt="" />
          <img className="last2" src={last} alt="" />
          <img className="last3" src={last} alt="" />
</div>
          </div>
        )
      }
      <div className="ota">
        <img className="coin" src={coin} alt="" />
        <h1 className="count">{count}</h1>
      </div>
      <img style={{marginTop:'50px'}} src={img} alt=""
        onClick={() => {
          setCount(count + 1)
          setShow(true)
          setTimeout(() => {
            setShow(false)
          }, 1000)
        }}

      />
      <h1 className={show ? 'first' : 'second'}>+1</h1>
      
      <img className="power" src={power} alt="" />

      <div className="box2">

        <img className="btn1"  src={exchange} alt="" 
        onClick={() => {
          setShow1(true)
        }}  
        />
        {
          show1 && (
            <div className="box1">
              <button onClick={() => {
                setShow1(false)
              }} className="btn">X</button>
              <img className="b1" src={i1} alt="" />
              <img className="b2" src={i2} alt="" />
              <img className="b3" src={i3} alt="" />
            </div>
          )
        }
      </div>

    </div>
  )
}
export default App