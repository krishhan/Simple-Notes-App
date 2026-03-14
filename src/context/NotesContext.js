import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from './AuthContext';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      loadNotes();
    } else {
      setNotes([]); // Clear notes on logout
    }
  }, [user]);

  const loadNotes = async () => {
    try {
      const storedNotesData = await AsyncStorage.getItem(`notes_${user.id}`);
      if (storedNotesData) {
        setNotes(JSON.parse(storedNotesData));
      } else {
        setNotes([]);
      }
    } catch (e) {
      console.error('Failed to load notes', e);
    }
  };

  const addNote = async (title, body) => {
    try {
      const newNote = {
        id: Date.now().toString(),
        title,
        body,
        createdAt: new Date().toISOString()
      };
      
      const newNotes = [newNote, ...notes];
      setNotes(newNotes);
      await AsyncStorage.setItem(`notes_${user.id}`, JSON.stringify(newNotes));
    } catch (e) {
      console.error('Error adding note', e);
    }
  };

  const deleteNote = async (id) => {
    try {
      const newNotes = notes.filter(n => n.id !== id);
      setNotes(newNotes);
      await AsyncStorage.setItem(`notes_${user.id}`, JSON.stringify(newNotes));
    } catch (e) {
      console.error('Error deleting note', e);
    }
  };

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, loadNotes }}>
      {children}
    </NotesContext.Provider>
  );
};
