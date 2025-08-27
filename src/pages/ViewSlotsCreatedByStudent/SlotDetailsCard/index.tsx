import { useState, useEffect } from 'react'
import { Center } from '@chakra-ui/react'
import { Slot } from '../../../utils/types'
import styles from './SlotDetailsCard.module.scss'

function SlotCard({
  slot,
  onBookSlot,
  onClick,
}: {
  slot: Slot
  onBookSlot: (slot: Slot) => void
  onClick: () => void
}) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])
  function handleJoinMeet() {
    window.location.replace('https://facecall.netlify.app/')
  }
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
        {time < new Date(slot.date) ||
        (new Date(time).getDate() === new Date(slot.date).getDate() &&
          `${time.getHours()}:${time.getMinutes()}` < slot.time) ? (
          <button className="schForLaterBtn" disabled>
            Scheduled for Later
          </button>
        ) : (
          <button className="joinNowBtn" onClick={handleJoinMeet}>
            Join Now
          </button>
        )}
      </div>
    </div>
  )
}

export default SlotCard
