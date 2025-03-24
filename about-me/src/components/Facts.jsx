const Facts = (props) => {
    const factSet = props.set;

    return (
        <div>
            <ul className="list-disc">
                {factSet.set.map(fact => <li>{fact}</li>)}
            </ul>
        </div>
    )
}

export default Facts;