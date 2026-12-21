function ScrollUp() {
    function goTop() {
        document.documentElement.scrollTop = 0
    }

    return (
        <div className='top-btn' onClick={goTop}>
            <i className='fa fa-arrow-up'></i>
        </div>
    )
}

export default ScrollUp