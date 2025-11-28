import { createSlice } from '@reduxjs/toolkit';

const projectSlice = createSlice({
  name: 'project',
  initialState: {
    projects: [],      // list of all projects
    currentProject: null, // project currently selected/viewed
  },
  reducers: {
    setProjects: (state, action) => {
      state.projects = action.payload;
    },
    addProject: (state, action) => {
      state.projects.push(action.payload);
    },
    updateProject: (state, action) => {
      const index = state.projects.findIndex(p => p._id === action.payload._id);
      if (index !== -1) state.projects[index] = action.payload;
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(p => p._id !== action.payload);
    },
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
    }
  }
});

export const { setProjects, addProject, updateProject, deleteProject, setCurrentProject } = projectSlice.actions;
export default projectSlice.reducer;
