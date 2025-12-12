import UserItem from "./UserItem/UserItem";
import type { IUser } from "../../types.ts";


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
