import React from 'react';
import { useSelector } from 'react-redux';

const UserModel = ({ id, show, setShow }) => {
  const getData = useSelector((state) => state.app.user);
  const users = getData.filter((item) => item.id == id);



  return (
    <>
      {users.map((items) => (
        <div key={items.id} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">User Details</h2>
            <div className="space-y-2">
              <p><span className="font-semibold">Name:</span> {items.name}</p>
              <p><span className="font-semibold">Email:</span> {items.email}</p>
              <p><span className="font-semibold">Age:</span> {items.age}</p>
              <p><span className="font-semibold">Gender:</span> {items.gender}</p>
            </div>
            <button
              onClick={() => setShow(!show)}
              className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default UserModel;
