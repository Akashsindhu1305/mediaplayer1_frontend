import React from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <>
      {/* welcome */}
      <div className="container">
        <div className="row my-5">
          <div className="col-md-6 px-4">
            <h4>Welcome to <span className='text-warning'>Media player</span></h4>
            <p className='mt-5 me-5 me-md-0' style={{ textAlign: 'justify' }}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cupiditate est deserunt sequi aperiam quae facere possimus iste odio repellat velit vero accusamus optio qui perferendis id laborum cumque, rem minus?Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt modi fugit eos consequatur, minus illum magni iure hic repudiandae eius ullam animi corrupti inventore ex dolor harum quod ea facere.</p>
            <Link to={'/Home'}><button className='btn btn-warning mt-5'>Get Started</button></Link>
          </div>
          <div className="col-md-6 px-4 d-flex justify-content-center align-items-center mt-5 mt-md-0">
            <img src="https://media.tenor.com/lhlDEs5fNNEAAAAM/music-beat.gif" alt="no image" className='w-50' />
          </div>
        </div>
      </div>
      {/* features */}
      <div className="container">
        <div className="row my-5">
          <div className="col-md-2"></div>
          <div className="col-md-8 d-md-flex  justify-content-center align-items-center">
            <Card className=' mb-5 mb-md-0 ms-4 ms-md-3' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKOIIylmyqQ6_nJlieeXqUZIjyGhpXODGU4Q&s" />
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the
                  bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
            {/* card2 */}
            <Card className=' mb-5 mb-md-0 ms-4 ms-md-3' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://media.tenor.com/SZ0mKr1WKMsAAAAe/music-wave.png" />
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the
                  bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
            {/* card3 */}
            <Card className='mb-5 mb-md-0 ms-4 ms-md-3' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://i.pinimg.com/originals/08/3d/70/083d70f3792781287b62ebb49766bca9.gif" />
              <Card.Body>
                <Card.Title>Card Title</Card.Title>
                <Card.Text>
                  Some quick example text to build on the card title and make up the
                  bulk of the card's content.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-2"></div>
        </div>
      </div>
      {/* youtube */}
      <div className="container">
        <div className="row my-5 px-4 px-md-4">
          <div className="col-md-1"></div>
          <div className="col-md-5">
            <h4 className='text-warning fs-1'>Simple fast and Powerful</h4>
            <p className='me-5 me-md-0' style={{ textAlign: 'justify' }}><span className='fs-5 mt-3 '>Play Everything</span> : Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid cum, ratione dolore hic non rem voluptatem laborum ut expedita commodi voluptas neque excepturi odio. Eius quos suscipit maxime reprehenderit porro!</p>
            <p className='me-5 me-md-0' style={{ textAlign: 'justify' }}><span className='fs-5 mt-3 '>Play Everything</span> : Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid cum, ratione dolore hic non rem voluptatem laborum ut expedita commodi voluptas neque excepturi odio. Eius quos suscipit maxime reprehenderit porro!</p>
            <p className='me-5 me-md-0' style={{ textAlign: 'justify' }}><span className='fs-5 mt-3'>Play Everything</span> : Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid cum, ratione dolore hic non rem voluptatem laborum ut expedita commodi voluptas neque excepturi odio. Eius quos suscipit maxime reprehenderit porro!</p>
          </div>
          <div className="col-md-5 ms-0 ms-md-3">
            <iframe className='w-100 px-2 px-md-0 me-5 me-md-0' width="974" height="514" src="https://www.youtube.com/embed/SyluwH2ycDA?list=RDSyluwH2ycDA" title="KULASTHREE (Official Video) - ThirumaLi x ThudWiser | Def Jam India" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <div className="col-md-1"></div>
        </div>
      </div>
    </>
  )
}

export default Landing