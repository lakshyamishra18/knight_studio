import { useState } from 'react'

function Header() {
    const [open, setOpen] = useState(false)
    const [drop, setDrop] = useState(false)
    const [deep, setDeep] = useState(false)

    function clickDrop(e) {
        e.preventDefault()
        setDrop(!drop)
    }

    function clickDeep(e) {
        e.preventDefault()
        setDeep(!deep)
    }

    return (
        <header className='navbar'>
            <div className='logo'>
                <img src='img/logo.png' alt='logo' />
            </div>
            <ul className={open ? 'links links-open' : 'links'}>
                <li><a href='#' className='on'>Home</a></li>
                <li><a href='#about'>About</a></li>
                <li><a href='#services'>Services</a></li>
                <li><a href='#team'>Team</a></li>
                <li><a href='#'>Pricing</a></li>
                <li className='drop'>
                    <a href='#' onClick={clickDrop}>Drop Down <img src='chevron-down.svg' alt='' className='arrow' /></a>
                    {drop && (
                        <ul className='drop-list'>
                            <li><a href='#'>Drop Down 1</a></li>
                            <li className='deep'>
                                <a href='#' onClick={clickDeep}>Deep Drop Down <span className='sub-arrow'>&#9662;</span></a>
                                {deep && (
                                    <ul className='deep-list'>
                                        <li><a href='#'>Dropdown1</a></li>
                                        <li><a href='#'>Dropdown1</a></li>
                                        <li><a href='#'>Dropdown1</a></li>
                                        <li><a href='#'>Dropdown1</a></li>
                                        <li><a href='#'>Dropdown1</a></li>
                                    </ul>
                                )}
                            </li>
                            <li><a href='#'>Drop Down 2</a></li>
                            <li><a href='#'>Drop Down 3</a></li>
                        </ul>
                    )}
                </li>
                <li><a href='#contact'>Contact</a></li>
            </ul>
            <div className='bar-icon' onClick={() => setOpen(!open)}>
                <i className={open ? 'fa fa-times' : 'fa fa-bars'}></i>
            </div>
        </header>
    )
}

export default Header