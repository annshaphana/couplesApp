import React, { useState } from 'react';
import { View, Text, Modal, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

// ======= Model: Data =======
const users = [
  { id: '1', name: 'Dharsi', age: 25, city: 'Jaffna' },
  { id: '2', name: 'Sita', age: 28, city: 'Colombo' },
  { id: '3', name: 'Ravi', age: 30, city: 'Kandy' },
];

export default function Users() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Modal open function
  const openModal = (user: any) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User List</Text>

      {/* ======= View: User List ======= */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userItem}
            onPress={() => openModal(item)}
          >
            <Text style={styles.userName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {/* ======= Modal ======= */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            {selectedUser && (
              <>
                <Text style={styles.modalTitle}>{selectedUser.name}</Text>
                <Text>Age: {selectedUser.age}</Text>
                <Text>City: {selectedUser.city}</Text>
                <Button title="Close" onPress={() => setModalVisible(false)} />
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ======= Styles =======
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f2f2f2' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  userItem: { padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 8 },
  userName: { fontSize: 18 },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: 300,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});
