function Team() {
    const members = [
        { id: 1, pic: 'img/team/team-1.jpg', name: 'Watler White', post: 'CHIEF EXECUTIVE OFFICER', bio: 'Animi est delectus alias quam repellendus nihil nobis dolor. Est sapiente occaecati et dolore. Omnis aut ut nesciunt explicabo qui. Eius nam deleniti ut omnis' },
        { id: 2, pic: 'img/team/team-2.jpg', name: 'Sarah Jhonson', post: 'PRODUCT MANAGER', bio: 'Aspernatur iste esse aliquam enim et corporis. Molestiae voluptatem aut eligendi quis aut. Libero vel amet voluptatem eos rerum non doloremque' },
        { id: 3, pic: 'img/team/team-3.jpg', name: 'William Anderson', post: 'CTO', bio: 'Ut enim possimus nihil cupiditate beatae. Veniam facere quae non qui necessitatibus rerum eos vero. Maxime sit sunt quo dolor autem est qui quaerat' }
    ]

    return (
        <section className='team-sec' id='team'>
            <div className='heading'>
                <h2>Team Members</h2>
            </div>
            <div className='team-row'>
                {members.map((m) => (
                    <div className='member' key={m.id}>
                        <img src={m.pic} alt={m.name} />
                        <h4>{m.name}</h4>
                        <span>{m.post}</span>
                        <p>{m.bio}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Team