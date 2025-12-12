import { useState } from "react";
import { toast } from "react-toastify";
import type { IUser, UserMutation } from "../../types.ts";




interface Props {
    addUser: (newUser: IUser) => void;
}

const UserForm: React.FC<Props> = ({ addUser }) => {
    const [form, setForm] = useState<UserMutation>({
        name: '',
        email: '',
        role: 'user',
        active: false,
    });

    const onInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const onCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({
            ...prev,
            active: e.target.checked,
        }));
    };

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.name.trim().length === 0 || form.email.trim().length === 0) {
            toast.error('Please fill name and email fields');
        } else {
            addUser({
                ...form,
                id: String(new Date().toISOString()),
            });

            setForm({
                name: '',
                email: '',
                role: 'user',
                active: false,
            });

            toast.success('User created successfully');
        }
    };

    return (
        <div>
            <h4>UserForm</h4>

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
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onInputChange}
                        id="email"
                        className="form-control"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="role">Role</label>
                    <select
                        name="role"
                        value={form.role}
                        onChange={onInputChange}
                        id="role"
                        className="form-control"
                    >
                        <option value="user">User</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div className="form-group form-check">
                    <input
                        type="checkbox"
                        name="active"
                        checked={form.active}
                        onChange={onCheckboxChange}
                        id="active"
                        className="form-check-input"
                    />
                    <label htmlFor="active" className="form-check-label">
                        Active
                    </label>
                </div>

                <button type="submit" className="btn btn-primary mt-2">
                    Create
                </button>
            </form>
        </div>
    );
};

export default UserForm;
