import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  GetUserListDto,
  GetUserListPayload,
  UserModel,
} from "./userApiTypes";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001",
  }),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    getUsers: builder.query<GetUserListDto<UserModel>, GetUserListPayload>({
      query: ({ page, limit, search }) => {
        const params = new URLSearchParams({
          _page: String(page),
          _per_page: String(limit),
        });

        if (search) {
          params.append("city", search);
        }

        return `/users?${params.toString()}`;
      },
      providesTags: ["Users"],
    }),

    getUserById: builder.query({
      query: (id: number) => `/users/${id}`,
    }),

    createUser: builder.mutation({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    updateUser: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Users"],
    }),

    deleteUser: builder.mutation<
      void,
      { id: number; page: number; limit: number }
    >({
      query: ({ id }) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      async onQueryStarted({ id, page, limit }, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(
            usersApi.util.updateQueryData(
              "getUsers",
              { limit, page },
              (draft) => {
                draft.data = draft.data.filter((user) => user.id !== id);
              },
            ),
          );
        } catch (error) {
          console.error("Delete failed", error);
        }
      },
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
