import { useState } from 'react'

function Contact() {
    const [val, setVal] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    function changeVal(e) {
        const { name, value } = e.target
        setVal((old) => ({
            ...old,
            [name]: value
        }))
    }

    function sendMsg(e) {
        e.preventDefault()
        if (!val.name || !val.email || !val.subject || !val.message) {
            alert('enter all fields')
            return
        }
        alert('message sent')
        setVal({ name: '', email: '', subject: '', message: '' })
    }

    return (
        <div className='contact-sec' id='contact'>
            <div className='heading'>
                <h2>CONTACT</h2>
                <p>Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem</p>
            </div>
            <div className='contact-row'>
                <div className='info-box'>
                    <div className='item-box'>
                        <div className='ic'>
                            <i className='fa fa-map-marker'></i>
                        </div>
                        <div className='txt'>
                            <h4>Location:</h4>
                            <p>A108 Adam Street, New York, NY 535022</p>
                        </div>
                    </div>
                    <div className='item-box'>
                        <div className='ic'>
                            <i className='fa fa-envelope'></i>
                        </div>
                        <div className='txt'>
                            <h4>Email:</h4>
                            <p>info@example.com</p>
                        </div>
                    </div>
                    <div className='item-box'>
                        <div className='ic'>
                            <i className='fa fa-phone'></i>
                        </div>
                        <div className='txt'>
                            <h4>Lorem Ipsum</h4>
                            <p>Voluptatum deleniti atque corrupti t</p>
                        </div>
                    </div>
                </div>
                <form className='form-box' onSubmit={sendMsg}>
                    <div className='two-col'>
                        <input type='text' name='name' placeholder='Your Name' value={val.name} onChange={changeVal} />
                        <input type='email' name='email' placeholder='Your Email' value={val.email} onChange={changeVal} />
                    </div>
                    <input type='text' name='subject' placeholder='Subject' value={val.subject} onChange={changeVal} />
                    <textarea name='message' placeholder='Message' rows='5' value={val.message} onChange={changeVal}></textarea>
                    <button type='submit'>Send Message</button>
                </form>
            </div>
        </div>
    )
}

export default Contact