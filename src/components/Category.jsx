import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect } from 'react'
import Videocard from './Videocard'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { addCategoryApi, addVideoCategoryApi, deleteCategoryApi, getCategoryApi } from '../services/allApi';

function Category({videoCategoryUpdateStatus}) {
  const [show, setShow] = useState(false);

  const [categoryName, setcategoryName] = useState("")
  // console.log(categoryName);
  const [categoryVideo, setcategoryVideo] = useState([])
  const [addCategoryStatus, setaddCategoryStatus] = useState({})
  const [deleteVideoCategory, setdeleteVideoCategory] = useState({})
  const [updateStatus, setupdateStatus] = useState({})

  // to close the modal
  const handleClose = () => {
    setShow(false);
    handleReset()
  }
  //to show the modal
  const handleShow = () => setShow(true);
  //to reset the data
  const handleReset = () => setcategoryName("")
  //to add category
  const handleAdd = async () => {
    if (categoryName == "") {
      toast.info('Please fill the category name')
    }

    else {
      const reqBody = {
        categoryName,
        categoryVideo: []
      }
      const result = await addCategoryApi(reqBody)
      console.log(result);
      if (result.status >= 200 && result.status < 300) {
        toast.success('Category added successfully')
        handleClose()
        setaddCategoryStatus(result)
      }
      else {
        toast.error('Something went wrong')
        handleClose()
      }

    }
  }
  //get category
  const getCategoryVideo = async () => {
    const result = await getCategoryApi()
    console.log(result);
    if (result.status >= 200 && result.status < 300) {
      setcategoryVideo(result.data)
    }

  }
  // console.log(categoryVideo);
  //delete a video
  const deletecategoryVideo = async (id) => {
    const result = await deleteCategoryApi(id)
    console.log(result);
    if (result.status >= 200 && result.status < 300) {
      setdeleteVideoCategory(result.data)
    }

  }
  const VideoDrop = (e) => {
    e.preventDefault()
  }
  const VideoOver = async (e, categoryDetails) => {
    console.log(e);
    console.log(categoryDetails);
    const video = JSON.parse(e.dataTransfer.getData("videoDetails"))
    console.log(video);

    if (categoryDetails.categoryVideo.find((item) => item.id == video.id)) {
      toast.warning('Video Already there in category')
    }
    else {
      categoryDetails.categoryVideo.push(video)
      console.log(categoryDetails);

      const result = await addVideoCategoryApi(categoryDetails.id, categoryDetails)
      console.log(result);

      if (result.status >= 200 && result.status < 300) {
        toast.success('Video Added Successfully')
        setupdateStatus(result.data)
      }
      else {
        toast.error('Something went Wrong')
      }


    }


  }
  const videoDrag = (e, video, category) => {
    // console.log(e);
    // console.log(video);
    // console.log(category);

    const details = {
      videoDetails: video,
      categoryDetails: category
    }
    e.dataTransfer.setData("details", JSON.stringify(details))

  }

  useEffect(() => {
    getCategoryVideo()
  }, [addCategoryStatus, deleteVideoCategory, updateStatus,videoCategoryUpdateStatus])
  return (
    <>
      <h5 className='my-49'>Category</h5>
      <button onClick={handleShow} className='btn btn-warning w-100'>Add Category</button>
      {categoryVideo?.length > 0 ?
        categoryVideo?.map((item, index) => (
          <div className='p-3 rounded border mt-4' key={index} droppable={true} onDragOver={(e) => VideoDrop(e)} onDrop={(e) => VideoOver(e, item)}>
            <div className='d-flex justify-content-between'>
              <p>{item?.categoryName}</p>
              <button onClick={() => deletecategoryVideo(item?.id)} className='btn btn-danger'><FontAwesomeIcon icon={faTrashCan} /></button>
            </div>
            {item?.categoryVideo?.length > 0 &&
              item?.categoryVideo.map((video, index) => (
                <div key={index} draggable onDragStart={(e) => videoDrag(e, video, item)}>
                  <Videocard video={video} present={true} />
                </div>
              ))

            }

          </div>
        ))

        :
        <p className='text-info my-4 text-center'>No Category Added..</p>
      }


      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='text-warning'>Add Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form action="" className='p-3 border rounded'>
            <input value={categoryName} onChange={(e) => setcategoryName(e.target.value)} type="text" placeholder='Enter Your Category' className='form-control' />
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleReset}>
            Reset
          </Button>
          <Button variant="warning" onClick={handleAdd}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
      <ToastContainer theme='colored' position='top-center' autoClose={2000} />
    </>
  )
}

export default Category