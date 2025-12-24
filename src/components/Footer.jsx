import { faFacebook, faFacebookF, faInstagram, faLinkedin, faTwitter, faWhatsapp, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faVideo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-4 p-4">
            <h5 className='text-warning '><FontAwesomeIcon icon={faVideo} beat className='me-3' />Media Player </h5>
            <p className='mt-4'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro, at adipisci neque repellendus aspernatur incidunt possimus repudiandae. Ad aspernatur omnis ea doloribus mollitia nesciunt perferendis autem, commodi tempore facilis quo.</p>
          </div>
          <div className="col-md-2 p-4 d-md-flex justify-content-center align-items-center">
           <div>
              <h5>Links</h5>
              <Link to={'/'}><p className='mt-4'>Landing page</p></Link>
             <Link to={'/Home'}> <p>Home page</p></Link>
             <Link to={'/watch-history'}> <p>Watch-History</p></Link>
           </div>

          </div>
          <div className="col-md-2 p-4 d-md-flex justify-content-center align-items-center">
            <div>
               <h5>Guides</h5>
              <p className='mt-4'>Bootstrap</p>
              <p>React Bootstrap</p>
              <p>Bootswatch</p>
            </div>
          </div>
          <div className="col-md-4 p-4">
            <h5>Contact us</h5>
            <div className='d-flex mt-4 pe-4'>
               <input type="text" placeholder='Email Id' className='form-control' />
               <button className='btn btn-warning ms-3'>subscribe</button>
            </div>
            <div className='d-flex justify-content-around mt-3 fs-4'>
               <FontAwesomeIcon icon={faInstagram} />
               <FontAwesomeIcon icon={faXTwitter} />
               <FontAwesomeIcon icon={faFacebook} />
               <FontAwesomeIcon icon={faWhatsapp} />
               <FontAwesomeIcon icon={faLinkedin} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer