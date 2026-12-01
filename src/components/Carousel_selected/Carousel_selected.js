import React, { useState } from 'react'
import './Carousel_selected.css'
import { selected_items } from './selected_items'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

export const Carousel_selected = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
  }

  const goToNext = () => {
    if (currentIndex < selected_items.length - 1)
      setCurrentIndex(currentIndex + 1)
  }
  /* eslint-disable */
  const goToSlide = index => {
    setCurrentIndex(index)
  }

  return (
    <>
      <div className='carousel-container shape select'>
        <button
          className={`nav-button left select ${currentIndex === 0 ? 'disabled' : ''}`}
          onClick={goToPrevious}
          /* eslint-disable */
          disabled={currentIndex === 0}>
          <FaArrowLeft className='arrow-icon' />
        </button>

        <div className='carousel-content shape select'>
          {selected_items[currentIndex].video ? (
            <video
              key={currentIndex}
              className='carousel-image shape select'
              src={selected_items[currentIndex].video}
              controls
              playsInline
              disablePictureInPicture
              controlsList='nodownload nofullscreen noremoteplayback'
              preload='metadata'
            />
          ) : (
            <img
              className='carousel-image shape'
              src={selected_items[currentIndex].image}
              alt={selected_items[currentIndex].title}
            />
          )}
        </div>

        <button
          className={`nav-button right select ${currentIndex === selected_items.length - 1 ? 'disabled' : ''}`}
          onClick={goToNext}
          /* eslint-disable */
          disabled={currentIndex === selected_items.length - 1}>
          <FaArrowRight className='arrow-icon' />
        </button>

        <div className='carousel-indicators'>
          {selected_items.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              /* eslint-disable */
              onClick={() => goToSlide(index)}></button>
          ))}
        </div>
        <h6 className='carousel-title'>{selected_items[currentIndex].title}</h6>
      </div>
    </>
  )
}
