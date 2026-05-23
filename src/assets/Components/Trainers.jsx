import React from 'react'
import './styles/programs.css'
import { trainerData } from '../Data/Data'
const Trainers = () => {
  return (
    <section className='programs reveal' id='trainers'>
          <h2 className='section-title'>Meet Our Trainers</h2>
          <div className='programs-grid'>
            {
              trainerData.map((trainer)=>(
                <div className='card' key={trainer.id}>
                  <img src={trainer.img}/>
                  <h3>{trainer.name}</h3>
                  <p>{trainer.role}</p>
                </div>
              )
            )
            }
          </div>
        </section>
  )
}

export default Trainers