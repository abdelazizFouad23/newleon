import React from 'react'
import homeImg from '../Image/landing.jpg.jpg'

import servImg from '../Image/services.jpg'
import aboutImg from '../Image/about.jpg'
import portoImg1 from '../Image/portfolio-1.jpg'
import portoImg2 from '../Image/portfolio-2.jpg'
import portoImg3 from '../Image/portfolio-3.jpg'
import firstImg3 from '../Image/logo.png'
import { Link } from 'react-router-dom'

export default function Project() {
  return (<div>


    {/* All Project Here */}

<div className="first">
  <img src={firstImg3} alt="" />
  <div className="nav">
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    {/* <a className="navbar-brand" href="#">Navbar</a> */}
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">

        <li className="nav-item">
          <Link className="nav-link" to="home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="about">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="services">Services</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="contact">Contact</Link>
        </li>


      </ul>

    </div>
  </div>
</nav>
  </div>
      <div className="imptyn">

    </div>
</div>


        <div className="home">

    {/* <div className="img1 ">
            <img className='w-100' src={homeImg} alt="" />

    </div> */}
    <div className="content1 ">
        <h1>Hello There</h1>
        <p>We are Leon - Super Creative & Minimal Agency Web Template</p>
    </div>

    </div>
    {/* <div className="impty">

    </div> */}

    {/* <div className="icon">
      <div className="icon1 p-md-5">
        <i className='fa-solid fa-wand-magic-sparkles'></i>
        <h2>Tell Us Your Idea</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
      </div>
      <div className="icon1">
        <i className='fa-regular fa-gem'></i>
        <h2>Tell Us Your Idea</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
      </div>
      <div className="icon1">
        <i className='fa-solid fa-earth-americas'></i>
        <h2>Tell Us Your Idea</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
      </div>
    </div> */}

      <div className="container ">
        <div className="row">
          <div className="col-md-4">
            <div className="ic">
              <i className='fa-regular fa-gem'></i>
                  <h2>Tell Us Your Idea</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="ic">
              <i className='fa-regular fa-gem'></i>
                  <h2>Tell Us Your Idea</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="ic">
              <i className='fa-regular fa-gem'></i>
                  <h2>Tell Us Your Idea</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
            </div>
          </div>
        </div>
      </div>


    {/* <div className="impty">

    </div> */}


      <div className="services">

        <h1>Services</h1>
        <h6>Don't be busy, be productive</h6>
      </div>
      
<div className='w'>
      <div className="container ">
        <div className="row">
          <div className="col-md-6">
            <div className="servcont">
              <i className='fa-solid fa-palette'></i>
              <div className="cont1">
                <h2>Graphic Design</h2>
                <p>Graphic design is the process of visual communication and problem-solving using one or more of typography, photography and illustration.</p>

              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="servcont">
              <i className='fa-brands fa-sketch'></i>
              <div className="cont1">
                <h2>Graphic Design</h2>
                <p>Graphic design is the process of visual communication and problem-solving using one or more of typography, photography and illustration.</p>

              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="servcont">
              <i className='fa-solid fa-pen-ruler'></i>
              <div className="cont1">
                <h2>Graphic Design</h2>
                <p>Graphic design is the process of visual communication and problem-solving using one or more of typography, photography and illustration.</p>

              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="servcont">
              <i className='fa-regular fa-gem'></i>
              <div className="cont1">
                <h2>Graphic Design</h2>
                <p>Graphic design is the process of visual communication and problem-solving using one or more of typography, photography and illustration.</p>

              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="abdo">
<img src={servImg} alt="" />  
    </div>
</div>


<div className="portfolio">

     <div className="services">

        <h1>Portfolio</h1>
        <h6>Don't be busy, be productive</h6>
      </div>
          {/* <div className="impty">

    </div> */}

<div className="porto">
  <div className="ppp">
    <img src={portoImg1} alt="" />
    <h2>Project Here</h2>
    <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
  </div>
  <div className="ppp">
    <img src={portoImg2} alt="" />
    <h2>Project Here</h2>
    <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
  </div>
  <div className="ppp">
    <img src={portoImg3} alt="" />
    <h2>Project Here</h2>
    <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
  </div>
</div>


</div>

    {/* <div className="impty">

    </div> */}


      <div className="services">

        <h1>About</h1>
        <h6>Less is more work , more.</h6>
      </div>
    {/* <div className="impty">

    </div> */}


    <div className="about d-flex justify-content-center align-items-center">
      <div className="ph">
        <img src={aboutImg} alt="" />
      </div>
      <div className="title">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus excepturi veritatis illo repudiandae explicabo esse iure. Nihil iure quibusdam ut minima velit in ipsam laudantium, qui ipsa est distinctio laborum.</p>
            <div className="impty">

    </div>
    <div className="fasel">

    </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In dignissimos porro nobis ab esse eaque deleniti, cupiditate enim id quis iste, distinctio aliquam temporibus nihil tempore ut sapiente autem? Eum.</p>

      </div>
    </div>

{/* 
    <div className="impty">

    </div>   */}

    <div className="contact">


            <div className="services">

        <h1>contact</h1>
        <h6>Don't be busy, be productive</h6>
      </div>
    <div className="impty">

    </div>
        <div className="impty">

    </div>

    <h1>Feel free to drop us a line at:</h1>
      <a  href="">leonagency@mail.com</a>
      <h6 className='py-5'>Find Us On Social Networks <i className="fa-brands fa-facebook p-3"></i><i className="fa-brands fa-youtube p-3"></i><i className="fa-brands fa-instagram p-3"></i> </h6>


    </div>

<div className="foot"><h6>"© 2022 "Leon All Right Reserved"</h6></div>



    {/* End Of The Project */}
    
    </div>
  )
}
