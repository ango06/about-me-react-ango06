const Favorites = (props) => {
    const favorite = props.favorite;

    return (
        <img src={favorite.media} alt={favorite.title} className="h-75" />
    )
}

export default Favorites;