const EventsPage = ()=>{
  return(
    <section className="events-page-section">
        <div className="events-page-container">
          <h2>Match-Day Events</h2>
           <div className="events-video-container">
             <video     
                src='/fn-video-2.mp4'
                autoPlay
                muted
                loop
                playsInline
                preload='auto'
                className='fn-video-2'
             />
            </div>

          <div className="events-page-img-container">
            <img src="/fn-event-1.webp" className="events-page-img" alt="events-page-img" />
          </div>
          <div className="events-page-img-container">
            <img src="/fn-event-2.webp" className="events-page-img" alt="events-page-img" />
          </div>
           <div className="events-page-img-container">
            <img src="/fn-event-9.jpg" className="events-page-img" alt="events-page-img" />
          </div>
           <div className="events-page-img-container">
            <img src="/fn-event-7.jpg" className="events-page-img" alt="events-page-img" />
          </div>
           <div className="events-page-img-container">
            <img src="/fn-event-6.jpg" className="events-page-img" alt="events-page-img" />
          </div>
           <div className="events-page-img-container">
            <img src="/fn-event-8.jpg" className="events-page-img" alt="events-page-img" />
          </div>
          
        </div>
    </section>
  )
}
export default EventsPage