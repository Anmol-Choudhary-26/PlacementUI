import React, { useState } from 'react'
import './style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faVolumeMute, faVolumeUp, faVideo, faPhone } from '@fortawesome/free-solid-svg-icons'
import { redirect } from 'react-router-dom'

function VideoConfMeet() {
  const [isVideoOn, setIsVideoOn] = useState(false)
  const [user1, setUser1] = useState({
    name: '',
  })
  const [user2, setUser2] = useState({
    name: '',
  })
  const [mute, setMute] = useState(true)
  function handleMuteButton() {
    if (mute === true) {
      setMute(false)
    } else {
      setMute(true)
    }
  }
  function handleVideoButton() {
    if (isVideoOn === true) {
      setIsVideoOn(false)
    } else {
      setIsVideoOn(true)
    }
  }
  function handleEndMeetButton() {
    redirect('/')
  }
  return (
    <div className="meetingBody">
      <div id="user1">
        {isVideoOn ? (
          <img alt="" src="" />
        ) : (
          <div className="image" id="user1Img">
            <img
              alt=""
              src="https://static.vecteezy.com/system/resources/previews/019/879/186/original/user-icon-on-transparent-background-free-png.png"
            />
          </div>
        )}
        <div className="username">{user1.name === '' ? <p>User 1</p> : <p>{user1.name}</p>}</div>
      </div>
      <div id="user2">
        {isVideoOn ? (
          <img alt="" src="" />
        ) : (
          <div className="image" id="user2Img">
            <img
              alt=""
              src="https://static.vecteezy.com/system/resources/previews/019/879/186/original/user-icon-on-transparent-background-free-png.png"
            />
          </div>
        )}
        <div className="username">{user2.name === '' ? <p>User 2</p> : <p>{user2.name}</p>}</div>
      </div>

      <div className="bottomButtons">
        <button id="muteBt" onClick={handleMuteButton}>
          {mute ? <FontAwesomeIcon icon={faVolumeMute} /> : <FontAwesomeIcon icon={faVolumeUp} />}
        </button>
        <button onClick={handleVideoButton} id="videoBt">
          <FontAwesomeIcon icon={faVideo} />
        </button>
        <button onClick={handleEndMeetButton} id="endMeetBt">
          <FontAwesomeIcon icon={faPhone} />
        </button>
      </div>
    </div>
  )
}
export default VideoConfMeet
