import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.user?.token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  }
}),
  tagTypes: ['Project','Board','Task'],
  endpoints: (builder) => ({
  getProjects: builder.query({ query: () => '/projects', providesTags: ['Project'] }),
  getProject: builder.query({ query: (id) => `/projects/${id}`, providesTags: ['Project'] }),

  getBoards: builder.query({
    query: (projectId) => `/boards?project=${projectId}`,
    providesTags: ['Board']
  }),

  getTasks: builder.query({ query: (boardId) => `/tasks?board=${boardId}`, providesTags: ['Task'] }),
  createTask: builder.mutation({
    query: (data) => ({ url:'/tasks', method:'POST', body:data }),
    invalidatesTags:['Task']
  }),
  updateTask: builder.mutation({
    query: ({id, data}) => ({ url:`/tasks/${id}`, method:'PUT', body:data }),
    invalidatesTags:['Task']
  }),

  // -------- NEW: moveTask mutation --------
  moveTask: builder.mutation({
    query: ({ taskId, fromBoardId, toBoardId, newIndex }) => ({
      url: '/tasks/move',
      method: 'PUT',
      body: { taskId, fromBoardId, toBoardId, newIndex },
    }),
    invalidatesTags: ['Project'], // refetch project after moving task
  }),
})

});

export const { useGetProjectsQuery, useGetProjectQuery, useGetBoardsQuery, useGetTasksQuery, useCreateTaskMutation, useUpdateTaskMutation, useMoveTaskMutation   } = api;
