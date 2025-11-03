import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

type User = {
	id: number;
	name: string;
};

export const apiSlice = createApi({
	baseQuery: fetchBaseQuery({ baseUrl: "/mock/" }),
	tagTypes: ["User"],
	endpoints: (builder) => ({
		getUsers: builder.query<User[], void>({
			query: () => "users",
			providesTags: ["User"],
		}),
		addUser: builder.mutation<User, Omit<User, "id">>({
			query: (arg) => ({
				url: "users",
				method: "POST",
				body: arg,
			}),
			invalidatesTags: ["User"],
		}),
	}),
});

export const { useGetUsersQuery, useAddUserMutation } = apiSlice;
