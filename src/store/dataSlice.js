import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  note: [],
  folder: [],
  token: '',
};

const dataSlice = createSlice({
  name: "data", 
  initialState,
  reducers: {
    addNote: ( state, action ) => {
      state.note.push(action.payload);
    },

    resetNote: (state,action) => {
      state.note = [];
    },

    updateNote: (state, action) => {
      const updatedNote = action.payload;
      const index = state.note.findIndex(note => note.id === updatedNote.id);
      if (index !== -1) {
        state.note[index] = updatedNote; 
      }
    },

    deleteNote: (state, action) => {
      const id = action.payload;
      state.note = state.note.filter((note) => note.id !== id);
    },

    addFolder: (state, action) => {
      state.folder.push(action.payload);
    },

    deleteFolder: (state, action) => {
      const id = action.payload;
      state.folder = state.folder.filter((folder) => folder.id !== id);
    },
  },
});

export const { addNote, addFolder, resetNote,updateNote, deleteNote, deleteFolder } = dataSlice.actions;

export default dataSlice.reducer;

export const getNote = (state) => state.data.note;
export const getFolder = (state) => state.data.folder;
export const getToken = (state) => state.data.token;