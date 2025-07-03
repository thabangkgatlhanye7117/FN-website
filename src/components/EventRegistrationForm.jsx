import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom';
import emailjs from "@emailjs/browser";


const EventRegistrationForm = () => {
  const form = useRef();
  const navigate = useNavigate();

  const sendEmail = (e) =>{
    e.preventDefault();

    emailjs.sendForm(
      "service_p2xx8ke",
      "template_67vpkxu",
      form.current,
      "aK8oOGYOtTaLR24fl"
    )
    .then(
        (result) =>{
          console.log("Email sent successfully", result.text);
           navigate('/thank-you');
        },
        (error)=> {
          console.error("Email send error:", error.text);
          alert("Submission failed, please check connection and try again");
        }
        

    )
  }

   

     

  return(
    <form ref={form} onSubmit={sendEmail} className='event-form'>
        <h1>Register for "MATCH-DAY II"</h1>
        <h4>We can't wait to see you there! Fill in your details below.</h4>
        <input type="text" name='name' placeholder='Name' className='event-form-input' required/>
        <input type="text" name='surname' placeholder='Surname' className='event-form-input' required/>
        <input type="email" name='email' placeholder='Email Address'  className='event-form-input' required/>

          <button type='submit'>Register</button>
    </form>
  );
   
};

export default EventRegistrationForm


