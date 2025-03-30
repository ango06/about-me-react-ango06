const Life = (props) => {
    const life = props.life;
    const effect = "transition delay-50 duration-300 ease-out hover:-translate-y-1 hover:scale-110";

    return (
        <div className="basis-full text-center">
            <img src={life.picture} className={`justify-self-center h-[200px] ${effect}`} />
            <p className="items-center m-[10px] p-[2px_12px] text-sm">{life.description}</p>
        </div>
    )
}

export default Life;