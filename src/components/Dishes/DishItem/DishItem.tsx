interface Props {
    dish: IDish;
}

const DishItem: React.FC<Props> = ({ dish }) => {
    let picture = dish.image;
    if (!dish.image) {
        picture = 'https://i.pinimg.com/736x/ec/b3/32/ecb3320a4cb66ecdd9dd903f1fd6a5d8.jpg';
    }

    const imageStyle = {
        backgroundImage: `url(${picture}) no-repeat center center / cover`,
    };

    return (
        <div className="card mb-2">
            <div className="row">
                <div className="col-sm-4" style={imageStyle}></div>
                <div className="col-sm-8">
                    <h5 className="card-title">{dish.name}</h5>
                    <p className="card-text small">{dish.description}</p>
                    <p className="card-text">{dish.price} KGS</p>
                </div>
            </div>
        </div>
    );
};

export default DishItem;
