import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const AddTaskScreen = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const onSave = () => {
    // hook up to backend or storage; for now just log
    console.log('Saving task', { title, description, date });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.backgroundTop} pointerEvents="none" />
      <View style={styles.backgroundBottom} pointerEvents="none" />
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.backArrow}>{'‹'}</Text>
          <Text style={styles.heading}>Add New Task</Text>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title is required"
            style={styles.input}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Description (Optional)</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Add notes..."
            style={[styles.input, styles.textArea]}
            multiline
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Due Date & Time</Text>
          <TextInput
            value={date}
            onChangeText={setDate}
            placeholder="Today, 6:00 PM"
            style={styles.input}
          />
        </View>
        <TouchableOpacity style={styles.cta} onPress={onSave}>
          <Text style={styles.ctaText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 32, backgroundColor: '#d6ecff' },
  backgroundTop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#d6ecff',
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
    backgroundColor: '#f4d4ff',
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
    gap: 18,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backArrow: { fontSize: 32, color: '#a1a1aa' },
  heading: { fontSize: 24, fontWeight: '700' },
  field: { gap: 8 },
  label: { fontSize: 14, color: '#6b7280', fontWeight: '600' },
  input: {borderWidth: 1,borderColor: '#e5e7eb',borderRadius: 22, paddingHorizontal: 18,paddingVertical: 14,fontSize: 16,},
  textArea: { minHeight: 120, textAlignVertical: 'top' },
  cta: {marginTop: 'auto',backgroundColor: '#fe4c64',borderRadius: 40,alignItems: 'center',paddingVertical: 16,},
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default AddTaskScreen;

