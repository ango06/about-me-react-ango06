const Socials = (props) => {
    const social = props.social;

    return (
        <div className="items-center text-center m-2 p-5 w-50 bg-[#dbcad1] rounded-2xl hover:bg-[#7a1747]">
            <a href={social.link} target="_blank">
            <img src={social.icon} alt={social.description} />
            </a>
            <p>{social.handle}</p>
        </div>
    )
}

export default Socials;