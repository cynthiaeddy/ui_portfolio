import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import ReCAPTCHA from 'react-google-recaptcha'
import './Contact.css'

export const Contact = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)

  const recaptchaRef = useRef(null)
  /* eslint-disable */
  const handleSubmit = async e => {
    e.preventDefault()

    if (isSending) return

    setIsSending(true)
    setStatusMessage('')

    try {
      const token = await recaptchaRef.current.executeAsync()

      if (!token) {
        throw new Error('Verification failed')
      }

      await emailjs.send(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        {
          name,
          email,
          message,
          'g-recaptcha-response': token,
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
      )

      setName('')
      setEmail('')
      setMessage('')
      setIsSubmitted(true)
    } catch (error) {
      console.error('Email submission failed:', error)

      setStatusMessage('Unable to send your message. Please try again.')
    } finally {
      recaptchaRef.current?.reset()
      setIsSending(false)
    }
  }

  return (
    <section className={`Container contact ${isSubmitted ? 'submitted' : ''}`}>
      <div className='Container_overlord'>
        {isSubmitted ? (
          <section className='SecondContainer success'>
            <div className='AboutContact success'>thank you!</div>
            <h4 className='h4 contact'>
              I&apos;ll be sure to get back to you within 48 hours.
            </h4>
            <Link to='/' className='ButtonContainer contact'>
              <div className='Button_website'>return home</div>
            </Link>
          </section>
        ) : (
          <section className='SecondContainer form'>
            <div className='AboutContact'>say hello</div>

            <form className='ContactForm' onSubmit={handleSubmit}>
              <div className='ContactForm text'>
                <label htmlFor='name' className='Contact_text'>
                  Name
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>

              <div className='ContactForm text'>
                <label htmlFor='email' className='Contact_text email'>
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  maxLength={254}
                />
              </div>

              <div className='ContactForm text'>
                <label htmlFor='message' className='Contact_text email message'>
                  Message
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  required
                  maxLength={5000}
                />
              </div>

              <ReCAPTCHA
                ref={recaptchaRef}
                size='invisible'
                sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
              />

              <button
                type='submit'
                className='Button_website form'
                disabled={isSending}>
                {isSending ? 'Sending...' : 'Send'}
              </button>

              {statusMessage && (
                <p className='Contact_status' role='alert'>
                  {statusMessage}
                </p>
              )}
            </form>
          </section>
        )}
      </div>
    </section>
  )
}
