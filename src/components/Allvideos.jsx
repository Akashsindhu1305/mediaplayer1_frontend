import React, { useEffect, useState } from 'react'
import Videocard from './Videocard'
import { addVideoCategoryApi, getVideoApi } from '../services/allApi';

function Allvideos({ addStatus , setvideoCategoryUpdateStatus}) {

    const [AllVideoDetails, setAllVideoDetails] = useState([])
    const [deleteVideoStatus, setdeleteVideoStatus] = useState({})

    const getAllVideos = async () => {
        const result = await getVideoApi()
        // console.log(result);
        if (result.status >= 200 && result.status < 300) {
            setAllVideoDetails(result.data)
        }

    }
    // console.log(AllVideoDetails);

    const VideoOver = (e) => {
        e.preventDefault()
    }

    const videoDrop = async (e) => {
        const details = JSON.parse(e.dataTransfer.getData("details"))
        console.log(details);

        const { categoryDetails, videoDetails } = details
        const newArray = categoryDetails.categoryVideo.filter((item) => item.id != videoDetails.id)
        console.log(newArray);

        const reqBody = {
             categoryName : categoryDetails.categoryName,
             categoryVideo: newArray,
             id:categoryDetails.id

        }

        const result = await addVideoCategoryApi(categoryDetails.id,reqBody)
        console.log(result);
        if(result.status>=200 && result.status<300){
            setvideoCategoryUpdateStatus(result.data)
        }
        


    }


    useEffect(() => {
        getAllVideos()
    }, [addStatus, deleteVideoStatus])

    return (
        <>
            <h5 className='my-4'>All Videos</h5>
            {AllVideoDetails.length > 0 ? <div className="container-fluid" droppable="true" onDragOver={(e) => VideoOver(e)} onDrop={(e) => videoDrop(e)}>
                <div className="row">
                    {AllVideoDetails?.map((item, index) => (
                        <div className="col-md-3 p-2" key={index}>
                            <Videocard video={item} setdeleteVideoStatus={setdeleteVideoStatus} />
                        </div>
                    ))}

                </div>
            </div>
                :
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-4"></div>
                        <div className="col-md-4 d-flex justify-content-center align-items-center flex-column">
                            <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-svg-download-png-6024626.png" alt="no image" className='w-100' />
                            <h5 className='text-info mt-2'>No Video Yet Added...</h5>
                        </div>
                        <div className="col-md-4"></div>
                    </div>
                </div>}
        </>
    )
}

export default Allvideos