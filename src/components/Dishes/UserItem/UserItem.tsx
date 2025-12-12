import React from "react";
import type { IUser } from "../../../types.ts";


interface Props {
    user: IUser;
}

const UserItem: React.FC<Props> = ({ user }) => {
    const picture = "https://cdn-icons-png.flaticon.com/512/3177/3177440.png";


    const imageStyle = {
        backgroundImage: `url(${picture})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
    };

    return (
        <div className="card mb-2">
            <div className="row p-3">
                <div className="col-sm-4" style={imageStyle}></div>

                <div className="col-sm-8">
                    <h5 className="card-title">{user.name}</h5>

                    <p className="card-text small">{user.email}</p>

                    <p className="card-text">
                        <strong>Role:</strong> {user.role}
                    </p>

                    <p className="card-text">
                        <strong>Active:</strong> {user.active ? "Yes" : "No"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UserItem;
