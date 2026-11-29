// import React, { useState } from 'react'
// import './Carousel_selected_works.css'
// import { selected_items as items } from './selected_items'
// import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

// export const Carousel_selected_works = () => {
//   const [currentIndex, setCurrentIndex] = useState(0)

//   const goToPrevious = () => {
//     if (currentIndex > 0) {
//       setCurrentIndex(currentIndex - 1)
//     }
//   }

//   const goToNext = () => {
//     if (currentIndex < items.length - 1) {
//       setCurrentIndex(currentIndex + 1)
//     }
//   }
//   /* eslint-disable */
//   const goToSlide = index => {
//     setCurrentIndex(index)
//   }

//   const currentItem = items[currentIndex]

//   return (
//     <div className='carousel-container selected-works'>
//       <button
//         className={`nav-button left ${currentIndex === 0 ? 'disabled' : ''}`}
//         onClick={goToPrevious}
//         disabled={currentIndex === 0}
//         /* eslint-disable */
//         aria-label='Previous project'>
//         <FaArrowLeft className='arrow-icon' />
//       </button>

//       <div className='carousel-content selected-works'>
//         <div className='selected-works-media'>
//           {currentItem.type === 'video' ? (
//             <video
//               key={currentIndex}
//               className='selected-works-video'
//               src={currentItem.src}
//               controls
//               preload='metadata'
//               playsInline
//             />
//           ) : (
//             <img
//               className={`selected-works-image ${currentItem.category}`}
//               src={currentItem.src}
//               alt={currentItem.alt}
//             />
//           )}
//         </div>
//       </div>

//       <button
//         className={`nav-button right ${
//           currentIndex === items.length - 1 ? 'disabled' : ''
//         }`}
//         onClick={goToNext}
//         disabled={currentIndex === items.length - 1}
//         aria-label='Next project'>
//         <FaArrowRight className='arrow-icon' />
//       </button>

//       <div className='carousel-indicators'>
//         {items.map((_, index) => (
//           <button
//             key={index}
//             className={`indicator ${index === currentIndex ? 'active' : ''}`}
//             onClick={() => goToSlide(index)}
//             aria-label={`Go to project ${index + 1}`}
//             aria-current={index === currentIndex ? 'true' : undefined}
//           />
//         ))}
//       </div>

//       <p className='selected-works-title'>{currentItem.title}</p>
//     </div>
//   )
// }

// export default Carousel_selected_works
