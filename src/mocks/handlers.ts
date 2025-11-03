import { delay, http, HttpResponse, type PathParams } from "msw";

type User = {
	id: number;
	name: string;
};

const users = [{ id: 0, name: "lyoz" }] satisfies User[];

export const handlers = [
	http.get("/mock/users", async () => {
		await delay(1000);
		return HttpResponse.json(users);
	}),
	http.post<PathParams, Omit<User, "id">, User>(
		"/mock/users",
		async ({ request }) => {
			await delay(1000);
			const { name } = await request.json();
			const newUser = { id: users.length, name };
			users.push(newUser);
			return HttpResponse.json(newUser);
		},
	),
];
