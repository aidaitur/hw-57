import {useState} from "react";

interface Props {
    addDish:(newDish: DishMutation) => void;
}

const DishForm: React.FC<Props> = ({addDish}) => {
    const [form, setForm] = useState<DishMutation>({
        name: '',
        description: '',
        image: '',
        price: 0,
    });

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        setForm(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        addDish(form);
    };

    return (
        <div>
            <h4>DishForm</h4>

            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={onInputChange}
                        id="name"
                        className="form-control"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={onInputChange}
                        id="description"
                        className="form-control"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image">Image</label>
                    <input
                        type="text"
                        name="image"
                        value={form.image}
                        onChange={onInputChange}
                        id="image"
                        className="form-control"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price</label>
                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={onInputChange}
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
