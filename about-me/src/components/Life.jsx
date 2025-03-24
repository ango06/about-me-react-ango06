const Life = (props) => {
    const life = props.life;

    return (
        <div className="basis-full text-center">
            <img src={life.picture} className="justify-self-center h-[200px]" />
            <p className="items-center m-[5px] p-[2px_12px] text-sm">{life.description}</p>
        </div>
    )
}

export default Life;