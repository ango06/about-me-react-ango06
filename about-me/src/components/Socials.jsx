const Socials = (props) => {
    const social = props.social;
    const effect = "transition delay-25 duration-250 ease-in hover:bg-[#7a1747] hover:scale-110";

    return (
        <div className={`items-center text-center m-2 p-[30px] w-[250px] bg-[#dbcad1] rounded-2xl shadow-[0_4px_8px_0_rgba(0,0,0,0.2)] ${effect}`}>
            <a href={social.link} target="_blank">
                <img src={social.icon} alt={social.description} className="justify-self-center h-25" />
            </a>
            <p className="mt-8 bg-white border border-black">{social.handle}</p>
        </div>
    )
}

export default Socials;