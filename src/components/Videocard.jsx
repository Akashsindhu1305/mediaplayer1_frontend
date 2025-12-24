import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import Card from 'react-bootstrap/Card';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addVideoApi, addVideoHistoryApi, deleteVideoApi } from '../services/allApi';

function Videocard({ video, setdeleteVideoStatus, present }) {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);

  const addVideoHistory = async () => {

    const date = new Date()
    console.log(date);

    const time = new Intl.DateTimeFormat("en-GB", { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(date)
    console.log(time);



    const reqBody = {
      caption: video.caption,
      url: video.embedlink,
      timeStamp: time
    }
    const result = await addVideoHistoryApi(reqBody)
    console.log(result);

  }
  const handleShow = () => {
    setShow(true);
    addVideoHistory()
  }

  const deleteAvideo = async (id) => {
    const result = await deleteVideoApi(id)
    console.log(result);
    if (result.status >= 200 && result.status < 300) {
      setdeleteVideoStatus(result.data)
    }

  }
  const VideoDrag = (e,video)=>{
     console.log(video);
     console.log(e);
     e.dataTransfer.setData("videoDetails",JSON.stringify(video))
     
     
  }
  return (
    <>
      <Card style={{ width: '100%' }} className='mt-3' draggable onDragStart={(e)=>VideoDrag(e,video)}>
        {!present &&<Card.Img onClick={handleShow} variant="top" src={video?.imageurl} style={{ height: "300px" }} />}
        <Card.Body className='d-flex justify-content-between'>

          <Card.Text>
            {video?.caption}
          </Card.Text>
          {!present &&<Button onClick={() => deleteAvideo(video?.id)} variant="danger"><FontAwesomeIcon icon={faTrashCan} /></Button>}
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe className='w-100 px-2 px-md-0 me-5 me-md-0' width="974" height="514" src={`${video?.embedlink}?autoplay=1`} title="KULASTHREE (Official Video) - ThirumaLi x ThudWiser | Def Jam India" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

        </Modal.Body>

      </Modal>
    </>
  )
}

export default Videocard