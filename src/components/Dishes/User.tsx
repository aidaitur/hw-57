import UserItem from "./UserItem/UserItem";
import type { IUser } from "../../types.d";


interface Props {
    users: IUser[];
}

const Users: React.FC<Props> = ({ users }) => {
    return (
        <>
            {users.map(user => (
                <UserItem key={user.id} user={user} />
            ))}
        </>
    );
};

export default Users;
