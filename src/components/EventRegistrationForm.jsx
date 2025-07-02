import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom'


const EventRegistrationForm = () => {
  const form = useRef();
  const navigate = useNavigate();

  const sendEmail = async (e) =>{
    e.preventDefault();
    const formData = new FormData(form.current);
    const data = Object.fromEntries(formData.entries());

    try {

      await emailjs.sendForm(
        'service id',
        'template id',
        form.current,
        'public key'
      );

      await fetch('https://script.google.com/macros/s/AKfycbxEms0s0H0pIZ6wFyMj6fJYW-YEMxCI372SRUckz7cJjzGIVXcTAvyX-UMDoHhbpPj7/exec', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {'Content-Type': 'application/json'},
      });

      navigate('/thank-you');
    } catch (err){
      console.error('Error:', err);
      alert('Submission Failed. Please try again.');
    }
  };

  return(
    <form ref={form} onSubmit={sendEmail} className='event-form'>
        <h1>Register for "MATCH-DAY II"</h1>
        <h4>We can't wait to see you there! Fill in your details below.</h4>
        <input type="text" name='name' placeholder='Name' required/>
        <input type="text" name='surname' placeholder='Surname' required/>
        <input type="email" name='email' placeholder='Email Address' required/>

          <button type='submit'>Register</button>
    </form>
  );
   
};

export default EventRegistrationForm