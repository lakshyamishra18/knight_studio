import { useState } from 'react'

function Footer() {
    const [mail, setMail] = useState('')

    function subClick(e) {
        e.preventDefault()
        if (!mail) {
            alert('enter email')
            return
        }
        alert('subscribed')
        setMail('')
    }

    return (
        <section className='banner'>
            <div className='banner-box'>
                <img src='img/hero-logo.png' alt='logo' />
                <h1>Night</h1>
                <p className='foot-text'>Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi fuga maxime saepe commodi placeat.</p>
                <form className='sub-box' onSubmit={subClick}>
                    <input type='email' placeholder='Enter your email' value={mail} onChange={(e) => setMail(e.target.value)} />
                    <button type='submit'>Subscribe</button>
                </form>
                <div className='social'>
                    <a href='#'><i className='fa fa-twitter'></i></a>
                    <a href='#'><i className='fa fa-facebook'></i></a>
                    <a href='#'><i className='fa fa-instagram'></i></a>
                    <a href='#'><i className='fa fa-skype'></i></a>
                    <a href='#'><i className='fa fa-linkedin'></i></a>
                </div>
                <div className='copy'>
                    <p>© Copyright <strong>Knight</strong> . All Rights Reserved</p>
                    <p className='by'>Designed by <span>BootstrapMade</span></p>
                </div>
            </div>
        </section>
    )
}

export default Footer