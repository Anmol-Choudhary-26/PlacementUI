import { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import { Text, Modal, ModalBody, ModalContent, ModalOverlay } from '@chakra-ui/react'
import Lottie from 'lottie-react'
import styles from '../AllSlots/AllSlots.module.scss'
import NotFound from '../../assets/animations/94729-not-found.json'
import SlotCard from './SlotDetailsCard'
import SlotDetails from '../../components/SlotDetails'
import React from 'react'
import axios from 'axios'

function ViewSlotsCreatedByStudent() {
  const [slots, setSlots] = useState([
    {
      id: nanoid(),
      title: 'Computer Networks',
      description: '2 hours session for doubts clearance of Computer Networks.',
      time: '10:00 ',
      duration: 10,
      date: '2023-07-13',
      created_at: '2022-12-12',
      createdBy: 'Rajat',
      booked: false,
      contact_email: 'rajat@dummygmail.com',
      contact_number: '1234567890',
    },
    {
      id: nanoid(),
      title: 'Internship Guidance',
      description: 'Internship guidance for computer science students by Amit.',
      time: '10:00 ',
      duration: 67,
      booked: false,
      date: '2023-07-13',
      created_at: '2022-12-12',
      createdBy: 'Amit',
      contact_email: 'amit@dummy.com',
      contact_number: '1234567890',
    },
    {
      id: nanoid(),
      title: 'Data Structures and Algorithms - 5',
      description: 'Class 5 on Data Structure and Algorithms series.',
      time: '10:00 ',
      duration: 70,
      booked: false,
      date: '2023-07-13',
      created_at: '2022-12-12',
      createdBy: 'Srishti',
      contact_email: 'srishti@dummyemail.com',
      contact_number: '1234567890',
    },
    {
      id: nanoid(),
      title: 'Cyber Security',
      description: 'Crash Course on Cyber Security',
      time: '11:00 ',
      duration: 60,
      date: '2024-04-14',
      created_at: '2022-12-12',
      createdBy: 'Abhinav',
      booked: false,
      contact_email: 'abhinav@dummyemail.com',
      contact_number: '1234567890',
    },
  ])
  const [isOpenModal, setIsOpenModal] = useState(false)
  const [modelData, setModalData] = useState<any>(null)
  const handleBookSlot = () => {
    // Implement logic to book the selected slot
    // console.log('Slot booked:', selectedSlot)
  }

  useEffect(() => {
    async function fetchSlots() {
      try {
        const response = await axios.get('https://tpo-portal.onrender.com/slot/created');
        console.log(response.data);
        setSlots(response.data);
      } catch (error) {
        console.error('Error fetching slots:', error);
      }
    }
    fetchSlots();
  }, []);

  const openModal = (slotData: any) => {
    setIsOpenModal(true)
    setModalData(slotData)
  }
  const closeModal = () => {
    setIsOpenModal(false)
  }
  return (
    <div className={styles.container}>
      <h1 className={styles.page_name}>Slots booked By You</h1>
      <div className={styles.slot_booking_page}>
        <div className={styles.content}>
          {slots.length === 0 ? (
            <div className={styles.lottie_container}>
              <Text className={styles.heading}>Oops....</Text>
              <div className={styles.animation_container}>
                <Lottie animationData={NotFound} />
              </div>
            </div>
          ) : (
            <div className={styles.slot_list}>
              {slots.map((slot) => (
                <React.Fragment key={slot.id}>
                  <SlotCard
                    key={slot.id}
                    slot={slot}
                    onBookSlot={handleBookSlot}
                    onClick={() => openModal(slot)}
                  />

                  <Modal
                    key={nanoid()}
                    id={nanoid()}
                    scrollBehavior="inside"
                    isOpen={isOpenModal}
                    onClose={closeModal}
                  >
                    <ModalOverlay backgroundColor="blackAlpha.300" />
                    <ModalContent className={styles.model_content} maxWidth={700}>
                      <ModalBody className={styles.modal_desc}>
                        <SlotDetails {...slot} />
                      </ModalBody>
                    </ModalContent>
                  </Modal>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default ViewSlotsCreatedByStudent
