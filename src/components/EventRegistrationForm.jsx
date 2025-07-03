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


      await fetch('https://script.google.com/macros/s/AKfycbwKS5jVaFDuryDpmTp2kv37An1h0UhD2IMKokmou_Ez9t2Q6qm5XoMGVexcw6KcxsQSrw/exec', {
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
        <input type="text" name='name' placeholder='Name' className='event-form-input' required/>
        <input type="text" name='surname' placeholder='Surname' className='event-form-input' required/>
        <input type="email" name='email' placeholder='Email Address'  className='event-form-input' required/>

          <button type='submit'>Register</button>
    </form>
  );
   
};

export default EventRegistrationForm

{/*
  function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("fn-match-day-2-form");

  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.name,
    data.surname,
    data.email,
    new Date()
  ]);

  const emailBody = `
  New Event Registration:
  Name: ${data.name}
  Surname: ${data.surname}
  Email: ${data.email}
  Time: ${new Date().toLocalString()}

  `;

  MailApp.sendEmail("jacasizwe@gmail.com", "New Event Registration", emailBody);
  return ContentService.createTextOutput(JSON.stringify({ success: true})).setMimeType(
    ContentService.MimeType.JSON
  ).setHeader("Access-Control-Allow-Origin", "*");
  
  */}
