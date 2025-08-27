import React, { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import {
  Text,
  Input,
  InputGroup,
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  background,
} from '@chakra-ui/react'
import Lottie from 'lottie-react'
import axios from 'axios'
import NotFound from '../../assets/animations/94729-not-found.json'
import { SlotDetailsCard } from '../../components/Cards'
import styles from './AllSlots.module.scss'
import Page500 from '../Page500'
import { Paginator } from '../../components'
import PageLoader from '../../components/PageLoader'
import SlotDetails from '../../components/SlotDetails'

function AllSlots() {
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
    // {
    //   id: nanoid(),
    //   title: 'Internship Guidance',
    //   description: 'Internship guidance for computer science students by Amit.',
    //   time: '10:00 ',
    //   duration: 67,
    //   date: '2023-07-13',
    //   created_at: '2022-12-12',
    //   createdBy: 'Amit',
    //   contact_email: 'amit@dummy.com',
    //   contact_number: '1234567890',
    // },
    // {
    //   id: nanoid(),
    //   title: 'Data Structures and Algorithms - 5',
    //   description: 'Class 5 on Data Structure and Algorithms series.',
    //   time: '10:00 ',
    //   duration: 70,
    //   date: '2023-07-13',
    //   created_at: '2022-12-12',
    //   createdBy: 'Srishti',
    //   contact_email: 'srishti@dummyemail.com',
    //   contact_number: '1234567890',
    // },
    // {
    //   id: nanoid(),
    //   title: 'Cyber Security',
    //   description: 'Crash Course on Cyber Security',
    //   time: '11:00 ',
    //   duration: 60,
    //   date: '2024-04-14',
    //   created_at: '2022-12-12',
    //   createdBy: 'Abhinav',
    //   contact_email: 'abhinav@dummyemail.com',
    //   contact_number: '1234567890',
    // },
    // Add more slots as needed
  ])

  const [isOpenModal, setIsOpenModal] = useState(false)
  const [modelData, setModalData] = useState<any>(null)

  useEffect(() => {
    async function fetchSlots() {
      try {
        const response = await axios.get('https://tpo-portal.onrender.com/slot/')
        console.log(response.data)
        setSlots(response.data)
      } catch (error) {
        console.error('Error fetching slots:', error)
      }
    }
    fetchSlots()
  }, [])

  const openModal = (slotData: any) => {
    setIsOpenModal(true)
    setModalData(slotData)
  }
  const closeModal = () => {
    setIsOpenModal(false)
  }
  function handleCreateSlot() {
    window.location.replace('https://placementnith.netlify.app/slot-post-form')
  }
  function handleViewSlots() {
    window.location.replace('https://placementnith.netlify.app/view-slots-booked-by-student')
  }
  function handleViewCreateSlot() {
    window.location.replace('https://placementnith.netlify.app/view-slots-created-by-student')
  }
  return (
    <div className={styles.container}>
      <h1 className={styles.page_name}>Slots</h1>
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
                  <SlotDetailsCard key={slot.id} slot={slot} onClick={() => openModal(slot)} />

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
      <div className={styles.buttonsDiv}>
        <button className={styles.createSlotBtn} onClick={handleCreateSlot}>
          Create Slot
        </button>
        <button className={styles.ViewSlotsBtn} onClick={handleViewSlots}>
          View slots Booked by You
        </button>
        <button className={styles.ViewSlotsBtn} onClick={handleViewCreateSlot}>
          View slots Created by You
        </button>
      </div>
    </div>
  )
}

export default AllSlots
