import { faCloudArrowDown, faFilm } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { addVideoApi } from '../services/allApi';

function Addvideo({setAddStatus}) {
    const [show, setShow] = useState(false);
    const handleClose = () => {
        setShow(false);
        handleReset()
    }
    const handleShow = () => setShow(true);

    const [videoDetails, setvideoDetails] = useState({
        caption: "",
        imageurl: "",
        embedlink: ""
    })
    // console.log(videoDetails);
    const handleReset = () => {
        setvideoDetails({
            caption: "",
            imageurl: "",
            embedlink: ""
        })
    }

    const handleAdd = async () => {
        const { caption, imageurl, embedlink } = videoDetails

        if (!caption || !imageurl || !embedlink) {
            toast.error('Please fill the form completely')
        }
        else {
            if (embedlink.startsWith('https://www.youtube.com/watch?')) {
                const Link = embedlink.slice(32, -14)
                // console.log(Link);
                const embLink = `https://www.youtube.com/embed/${Link}`
                const result = await addVideoApi({ caption, imageurl, embedlink: embLink })
                // console.log(result);

                if (result.status >= 200 && result.status <= 300) {
                    toast.success('Video Added Successfully')
                    handleClose()
                    setAddStatus(result.data)
                }
                else {
                    toast.success('Something Went Wrong')
                    handleReset()
                }
            }
            else {
                const Link = embedlink.slice(-30)
                // console.log(Link);
                const embLink = `https://www.youtube.com/embed/${Link}`
                const result = await addVideoApi({ caption, imageurl, embedlink: embLink })
                // console.log(result);


                if (result.status >= 200 && result.status <= 300) {
                    toast.success('Video Added Successfully')
                    handleClose()
                    setAddStatus(result.data)
                }
                else {
                    toast.success('Something Went Wrong')
                    handleReset()
                }


            }



        }
    }

    return (
        <>
            <div>
                <h5><span className='d-none d-md-inline'>Upload new Video</span><FontAwesomeIcon onClick={handleShow} icon={faCloudArrowDown} className='ms-2' /></h5>
            </div>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title className='text-warning'> <FontAwesomeIcon icon={faFilm} className='me-2' />Upload Videos</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Please fill the form completely</p>
                    <form action="" className='border p-3 rounded'>
                        <div className="mb-3">
                            <input value={videoDetails.caption} type="text" placeholder='video Caption' className='form-control' onChange={(e) => setvideoDetails({ ...videoDetails, caption: e.target.value })} />
                        </div>
                        <div className="mb-3">
                            <input value={videoDetails.imageurl} type="text" placeholder='video Image' className='form-control' onChange={(e) => setvideoDetails({ ...videoDetails, imageurl: e.target.value })} />
                        </div>
                        <div>
                            <input value={videoDetails.embedlink} type="text" placeholder='video URL' className='form-control' onChange={(e) => setvideoDetails({ ...videoDetails, embedlink: e.target.value })} />
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleReset}>
                        Reset
                    </Button>
                    <Button variant="warning" onClick={handleAdd}>
                        upload
                    </Button>
                </Modal.Footer>
            </Modal>

            <ToastContainer position='top-center' theme='colored' autoClose={2000} />
        </>
    )
}

export default Addvideo