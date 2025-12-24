import { faHome, faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteVideoHistoryApi, getVideoHistoryApi } from '../services/allApi'

function Watchhistory() {

  const [AllHistory, setAllHistory] = useState([])
  const [deleteaVideoHistory, setdeleteaVideoHistory] = useState({})

  const getVideoHistory = async () => {
    const result = await getVideoHistoryApi()
    console.log(result);
    if (result.status == 200) {
      setAllHistory(result.data)
    }
  }
  // console.log(AllHistory);

  const deleteVideoHistory = async (id) => {
    const result = await deleteVideoHistoryApi(id)
    // console.log(result);
    if (result.status >= 200 && result.status < 300) {
      setdeleteaVideoHistory(result.data)
    }

  }

  useEffect(() => {
    getVideoHistory()
  }, [deleteaVideoHistory])
  return (
    <>
      <div className='px-5 my-5 d-flex justify-content-between align-items-center'>
        <h5>Watch History</h5>
        <Link to={'/Home'} style={{ textDecoration: 'none' }}> <h5><span className='d-none d-md-inline'>Back home</span><FontAwesomeIcon icon={faHome} className='ms-2' /></h5></Link>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-1"></div>
          <div className="col-md-10 table-responsive">
            {AllHistory?.length > 0 ? <table className='table table-bordered mt-4'>
              <thead>
                <tr>
                  <th className='text-center bg-secondary'>Sl:no</th>
                  <th className='text-center bg-secondary'>Caption</th>
                  <th className='text-center bg-secondary'>Url</th>
                  <th className='text-center bg-secondary'>TimeStamp</th>
                  <th className='text-center bg-secondary'>Action</th>
                </tr>
              </thead>
              <tbody>
                {AllHistory.map((item, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>{item?.caption}</td>
                    <td><Link to={item?.url} target='_blank'>{item?.url}</Link></td>
                    <td>{item?.timeStamp}</td>
                    <td className='text-center'><button onClick={() => deleteVideoHistory(item?.id)} className='btn btn-danger'><FontAwesomeIcon icon={faTrashCan} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
              :
              <p>No hsitory</p>
            }
          </div>
          <div className="col-md-1"></div>
        </div>
      </div>
    </>
  )
}

export default Watchhistory