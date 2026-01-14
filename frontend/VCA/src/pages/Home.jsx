import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import { Button, IconButton, TextField } from '@mui/material'
import RestoreIcon from '@mui/icons-material/Restore'
import { AuthContext } from '../context/AuthContext'
import Navbar from '../utils/Navbar'
import '../css/Home.css'

export function Home () {
  let router = useNavigate()
  const [meetingCode, setMeetingCode] = useState('')

  const { addToUserHistory } = useContext(AuthContext)

  let handleJoinVideoCall = async () => {
    await addToUserHistory(meetingCode)
    router(`/${meetingCode}`)
  }

  return (
    <>
      <div className=' hero-background home'>
        <Navbar></Navbar>

        <div className='meetContainer'>
              <h2>Enter a meeting code to create or join a meeting</h2>

              <div className='meeting-code'>
                <TextField
                  size='small'
                  id="outlined-basic"
                  required
                  placeholder='Meeting Code'
                  variant='outlined'
                  onChange={(e) => setMeetingCode(e.target.value)}
                  sx={{
                    '& .MuiInputBase-input': {
                      color: 'white'
                    },
                    '& input::placeholder': {
                      color: 'white',
                      opacity: 0.7
                    },
                    '& .MuiInputLabel-root': {
                      color: 'white'
                    },
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: 'white'
                      },
                      '&:hover fieldset': {
                        borderColor: 'white'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'white'
                      }
                    }
                  }}
                />
                &nbsp;&nbsp;
                <Button onClick={handleJoinVideoCall} variant='contained'>Join</Button>
            </div>
            <p>Note*: Share this meeting code with participants to allow them to join the meeting.</p>
        </div>
      </div>
    </>
  )
}

export default withAuth(Home);
