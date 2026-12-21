function Services() {
    const list = [
        { id: 1, name: 'Est labore ad', info: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip' },
        { id: 2, name: 'Harum esse qui', info: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip' },
        { id: 3, name: 'Aut occaecati', info: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip' },
        { id: 4, name: 'Beatae veritatis', info: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip' }
    ]

    return (
        <div className='srv-sec' id='services'>
            <div className='heading'>
                <h2>SERVICES</h2>
                <p>Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem</p>
            </div>
            <div className='srv-row'>
                <div className='left'>
                    {list.map((x) => (
                        <div className='item-box' key={x.id}>
                            <div className='ic'>
                                <i className='fa fa-briefcase'></i>
                            </div>
                            <div className='txt'>
                                <h4>{x.name}</h4>
                                <p>{x.info}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='right'>
                    <img src='img/services.jpg' alt='services' />
                </div>
            </div>
        </div>
    )
}

export default Services