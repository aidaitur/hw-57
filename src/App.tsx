import { useState } from "react";
import UserForm from "./components/UserForm/UserForm";
import Users from "./components/Dishes/User";
import type { IUser, UserMutation } from "./types";

const App = () => {
    const [users, setUsers] = useState<IUser[]>([]);

    const addUser = (user: UserMutation) => {
        setUsers(prev => [
            ...prev,
            {
                ...user,
                id: new Date().toISOString(),
            },
        ]);
    };

    return (
        <main className="container mt-5">
            <div className="row justify-content-between p-4">
                <div className="col-4">
                    <UserForm addUser={addUser} />
                </div>

                <div className="col-4">
                    <Users users={users} />
                </div>
            </div>
        </main>
    );
};

export default App;
