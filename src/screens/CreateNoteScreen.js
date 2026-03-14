import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { NotesContext } from '../context/NotesContext';

export default function CreateNoteScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const { addNote } = useContext(NotesContext);

  const handleSave = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('Error', 'Note title and body cannot be empty');
      return;
    }
    
    addNote(title, body);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.formContainer}>
        <TextInput
          style={styles.inputTitle}
          placeholder="Note Title"
          placeholderTextColor="#888"
          value={title}
          onChangeText={setTitle}
        />
        
        <TextInput
          style={styles.inputBody}
          placeholder="Start typing your note..."
          placeholderTextColor="#888"
          value={body}
          onChangeText={setBody}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Note</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  inputTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 10,
    marginBottom: 20,
  },
  inputBody: {
    flex: 1,
    color: '#CCCCCC',
    fontSize: 16,
    lineHeight: 24,
  },
  saveButton: {
    backgroundColor: '#BB86FC',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  saveButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
