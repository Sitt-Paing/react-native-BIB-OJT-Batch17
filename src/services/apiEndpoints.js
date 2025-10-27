import { ApiService } from "./apiService";

const NOTE_ENDPOINT = 'notes';
const FOLDER_ENDPOINT = 'folders';

export const fetchNotesApi = () => 
    ApiService.get(NOTE_ENDPOINT);

export const createNoteApi = (noteData) => 
    ApiService.post(NOTE_ENDPOINT, noteData);

export const UpdateNoteApi = (noteData) => 
    ApiService.put(`${NOTE_ENDPOINT}/${noteData.id}`, noteData);

export const DeleteNoteApi = (id) => 
    ApiService.delete(`${NOTE_ENDPOINT}/${id}`);

export const fetchFoldersApi = () => 
    ApiService.get(FOLDER_ENDPOINT);

export const createFolderApi = (folderData) => 
    ApiService.post(FOLDER_ENDPOINT, folderData);

export const deleteFolderApi = (id) => 
    ApiService.delete(`${FOLDER_ENDPOINT}/${id}`);