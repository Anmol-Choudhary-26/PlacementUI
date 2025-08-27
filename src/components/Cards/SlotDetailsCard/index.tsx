import { useState, useEffect } from 'react'
import axios from 'axios'
import jwtDecode from 'jwt-decode'
import { describe } from 'node:test'
import { Slot } from '../../../utils/types'
import styles from './SlotDetailsCard.module.scss'
import { getDataFromLocalStorage } from '../../../utils/functions'

function SlotCard({ slot, onClick }: { slot: Slot; onClick: () => void }) {
  const handleBookSlot = (selectedSlot: any) => {
    console.log('called')
    let accessDecoded: any
    if ('access_token' in localStorage) {
      const accessToken = getDataFromLocalStorage('access_token')
      if (accessToken) {
        accessDecoded = jwtDecode(accessToken)
      }
    }
    // Implement logic to book the selected slot
    // console.log('Slot booked:', selectedSlot)
    console.log(selectedSlot)
    const objTosend = {
      booked: true,
      booked_by: accessDecoded.roll,
      title: selectedSlot.title,
      description: selectedSlot.description,
      time: selectedSlot.time,
      date: selectedSlot.date,
      duration: selectedSlot.duration,
      author: selectedSlot.author,
    }
    const data = axios.put('http://localhost:8000/slot/book_slot/', objTosend)
    console.log(data)
  }
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])
  return (
    <div className={styles['slot-card']}>
      <div onClick={onClick}>
        <div className={styles['slot-details']}>
          <div className={styles['title-div']}>
            <h3 className={styles.title}>{slot.title}</h3>
          </div>
          <p>
            <b>{slot.description}</b>
          </p>
          <p>Date: {slot.date}</p>
          <p>Start Time: {slot.time}</p>
          <p>Duration: {slot.duration} minutes</p>
        </div>
      </div>
      <div className={styles.buttonsDiv}>
        {slot.booked ? (
          <button>Booked</button>
        ) : (
          <div className={styles.buttonsDiv}>
            {time < new Date(slot.date) ||
            (new Date(time).getDate() === new Date(slot.date).getDate() &&
              `${time.getHours()}:${time.getMinutes()}` < slot.time) ? (
              <button onClick={() => handleBookSlot(slot)}>Book Slot</button>
            ) : (
              <button>Expired</button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default SlotCard
