const Images = (props) => {
    const image = props.image;

    return (
        <img src={image.media} alt={image.title} className={image.attr} />
    )
}

export default Images;