const Life = (props) => {
    const life = props.life;

    return (
        <div className="text-center">
            <img src={life.picture} className="h-50" />
            <p className="item-center m-1 p-3 text-sm">{life.description}</p>
        </div>
    )
}

export default Life;