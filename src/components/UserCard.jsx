import React from "react";

const UserCard = ({ user }) => {
  // Removed console.log(user) to avoid leaking user info to the console
  const { firstName, lastName, imageUrl, age, gender, bio } = user || {};
  return (
    <>
      <div className="card bg-base-200 w-full sm:w-96 shadow-sm">
        <figure>
          <img src={imageUrl} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {firstName ? `${firstName} ${lastName || ""}` : "User Card"}
          </h2>
          <p>Age: {age}</p>
          <p>Gender: {gender}</p>
          <p>Bio: {bio ? bio.slice(0, 100) : "No bio selected by user"}</p>

          <div className="card-actions w-full px-2">
            <div className="flex w-full flex-col sm:flex-row sm:justify-between gap-2">
              <button className="btn btn-primary w-full sm:w-auto">
                Ignore
              </button>
              <button className=" btn btn-primary w-full sm:w-auto">
                Interested
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserCard;
