import {useState} from "react";

const DishForm = () => {
    const [form, setForm] = useState({
        name: '',
        description: '',
        image: '',
        price: 0,
    });
    return (
        <div>
            <h4>DishForm</h4>

            <form>
            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    className="form-control"
                />
            </div>
            <div className="form-group">
                    <label htmlFor="name">Description</label>
                    <textarea
                    name="description"
                    id="description"
                    className="form-control"
                    />

            </div>
                <div className="form-group">
                    <label htmlFor="name">Image</label>
                    <input
                        type="text"
                        name="image"
                        id="image"
                        className="form-control"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="name">Price</label>
                    <input
                        type="number"
                        name="price"
                        id="price"
                        className="form-control"
                    />
                </div>
                <button type="submit" className="btn btn-primary mt-2">Create</button>
            </form>
        </div>
    );
};

export default DishForm;