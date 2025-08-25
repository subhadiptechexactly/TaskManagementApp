import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../redux/store';
import { addTask, toggleTask, removeTask } from '../../redux/slices/taskSlice';
import { logout } from '../../redux/slices/authSlice';

export default function TaskListScreen() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(s => s.tasks.items);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tasks</Text>
        <Button title="Logout" onPress={() => dispatch(logout())} />
      </View>
      <Button title="Add Task" onPress={() => dispatch(addTask({ id: Date.now().toString(), title: 'New Task' }))} />
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.taskText, item.completed && styles.completed]}>{item.title}</Text>
            <Button title={item.completed ? 'Undo' : 'Done'} onPress={() => dispatch(toggleTask({ id: item.id }))} />
            <Button title="Delete" onPress={() => dispatch(removeTask({ id: item.id }))} />
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet.</Text>}
        contentContainerStyle={tasks.length === 0 ? styles.emptyContainer : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  taskText: { flex: 1, marginRight: 12 },
  completed: { textDecorationLine: 'line-through', color: '#666' },
  empty: { textAlign: 'center', color: '#666' },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
});
