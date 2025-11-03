import { useState, type ChangeEvent } from "react";
import { useAddUserMutation, useGetUsersQuery } from "./app/services";

const AddUser = () => {
	const [addUser, { isLoading, isError }] = useAddUserMutation();
	const [name, setName] = useState("");

	const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
		setName(e.currentTarget.value);
	};

	const handleClick = async () => {
		await addUser({ name });
	};

	return (
		<div style={{ border: "red solid 2px" }}>
			<div>[Add User]</div>
			name: <input value={name} onChange={handleNameChange} />
			<button onClick={handleClick}>add</button>
			<div>isLoading: {JSON.stringify(isLoading)}</div>
			<div>isError: {JSON.stringify(isError)}</div>
		</div>
	);
};

const UserList = () => {
	const { data, isFetching, isError } = useGetUsersQuery();

	return (
		<div style={{ border: "red solid 2px" }}>
			<div>[User List]</div>
			<div>isFetching: {JSON.stringify(isFetching)}</div>
			<div>isError: {JSON.stringify(isError)}</div>
			<div>
				data:
				<ul>
					{data?.map((user) => (
						<li key={user.id}>{JSON.stringify(user)}</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export const App = () => {
	return (
		<div>
			<AddUser />
			<UserList />
		</div>
	);
};
