// ===== IMPORTS =====
import React, { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// ===== TYPES =====
// Each task has a unique id, text content, completed status, and timestamp
interface Task {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

// ===== MAIN APP COMPONENT =====
export default function HomeScreen() {
  // ----- State Management -----
  // tasks: array of Task objects (supports Create, Read, Update, Delete)
  // inputText: current text in the input field
  // editingId: the id of the task currently being edited (null if not editing)
  // nextId: auto-incrementing id counter for new tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nextId, setNextId] = useState(1);
  const inputRef = useRef<TextInput>(null);

  // ----- CREATE: Add a new task -----
  const addTask = () => {
    const trimmed = inputText.trim();
    if (trimmed.length === 0) return;

    const newTask: Task = {
      id: nextId,
      text: trimmed,
      completed: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]); // newest on top
    setNextId((prev) => prev + 1);
    setInputText("");
    Keyboard.dismiss();
  };

  // ----- UPDATE: Save edits to an existing task -----
  const saveEdit = () => {
    const trimmed = inputText.trim();
    if (trimmed.length === 0 || editingId === null) return;

    setTasks((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, text: trimmed } : t)),
    );
    setEditingId(null);
    setInputText("");
    Keyboard.dismiss();
  };

  // ----- UPDATE: Toggle task completed status -----
  const toggleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  // ----- Begin editing a task (populate input with task text) -----
  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setInputText(task.text);
    inputRef.current?.focus();
  };

  // ----- Cancel editing mode -----
  const cancelEdit = () => {
    setEditingId(null);
    setInputText("");
    Keyboard.dismiss();
  };

  // ----- DELETE: Remove a task with confirmation -----
  const deleteTask = (id: number) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setTasks((prev) => prev.filter((t) => t.id !== id));
          if (editingId === id) cancelEdit();
        },
      },
    ]);
  };

  // ----- Computed stats -----
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  // ===== UI LAYOUT =====
  return (
    <View style={styles.container}>
      {/* ── Header Section ── */}
      <View style={styles.headerSection}>
        <Text style={styles.headerEmoji}>📋</Text>
        <Text style={styles.headerTitle}>My Tasks</Text>
        <Text style={styles.headerSubtitle}>
          Stay organized, stay productive
        </Text>
      </View>

      {/* ── Stats Bar ── */}
      {totalCount > 0 && (
        <View style={styles.statsBar}>
          <View style={styles.statChip}>
            <Text style={styles.statNumber}>{totalCount}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statChip}>
            <Text style={[styles.statNumber, { color: "#10B981" }]}>
              {completedCount}
            </Text>
            <Text style={styles.statLabel}>Done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statChip}>
            <Text style={[styles.statNumber, { color: "#F59E0B" }]}>
              {totalCount - completedCount}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                  },
                ]}
              />
            </View>
          </View>
        </View>
      )}

      {/* ── Input Section ── */}
      <View style={styles.inputSection}>
        <View style={styles.inputRow}>
          <TextInput
            ref={inputRef}
            style={[styles.input, editingId !== null && styles.inputEditing]}
            placeholder={
              editingId !== null
                ? "Edit your task..."
                : "What needs to be done?"
            }
            placeholderTextColor="#94A3B8"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={editingId !== null ? saveEdit : addTask}
            returnKeyType="done"
          />
        </View>
        <View style={styles.buttonRow}>
          {editingId !== null ? (
            <>
              <Pressable
                style={({ pressed }) => [
                  styles.btn,
                  styles.btnCancel,
                  pressed && styles.btnCancelPressed,
                ]}
                onPress={cancelEdit}
              >
                <Text style={styles.btnCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.btn,
                  styles.btnSave,
                  pressed && styles.btnSavePressed,
                  inputText.trim().length === 0 && styles.btnDisabled,
                ]}
                onPress={saveEdit}
                disabled={inputText.trim().length === 0}
              >
                <Text style={styles.btnSaveText}>💾 Save Changes</Text>
              </Pressable>
            </>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.btn,
                styles.btnAdd,
                pressed && styles.btnAddPressed,
                inputText.trim().length === 0 && styles.btnDisabled,
              ]}
              onPress={addTask}
              disabled={inputText.trim().length === 0}
            >
              <Text style={styles.btnAddText}>＋ Add Task</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* ── Task List (Read) ── */}
      <ScrollView
        style={styles.taskList}
        contentContainerStyle={styles.taskListContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {totalCount === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🎯</Text>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySubtitle}>
              Add your first task above to get started!
            </Text>
          </View>
        ) : (
          tasks.map((item) => (
            <View
              key={item.id}
              style={[
                styles.taskCard,
                item.completed && styles.taskCardCompleted,
                editingId === item.id && styles.taskCardEditing,
              ]}
            >
              {/* Left: Checkbox */}
              <Pressable
                style={[
                  styles.checkbox,
                  item.completed && styles.checkboxChecked,
                ]}
                onPress={() => toggleComplete(item.id)}
              >
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </Pressable>

              {/* Center: Task content */}
              <View style={styles.taskContent}>
                <Text
                  style={[
                    styles.taskText,
                    item.completed && styles.taskTextCompleted,
                  ]}
                  numberOfLines={2}
                >
                  {item.text}
                </Text>
                <Text style={styles.taskTime}>
                  {item.createdAt.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {item.completed ? "  ·  Completed ✓" : ""}
                </Text>
              </View>

              {/* Right: Action buttons */}
              <View style={styles.taskActions}>
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    pressed && styles.actionBtnPressed,
                  ]}
                  onPress={() => startEdit(item)}
                >
                  <Text style={styles.actionBtnEditIcon}>✏️</Text>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    pressed && styles.actionBtnPressed,
                  ]}
                  onPress={() => deleteTask(item.id)}
                >
                  <Text style={styles.actionBtnDeleteIcon}>🗑️</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

// ===== STYLESHEET =====
const styles = StyleSheet.create({
  // ── Layout ──
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8",
    paddingTop: Platform.OS === "android" ? 48 : 56,
  },

  // ── Header ──
  headerSection: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  headerEmoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },

  // ── Stats Bar ──
  statsBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    shadowColor: "#64748B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statChip: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#3B82F6",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 1,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#E2E8F0",
  },
  progressContainer: {
    position: "absolute",
    bottom: 0,
    left: 16,
    right: 16,
  },
  progressTrack: {
    height: 3,
    backgroundColor: "#E2E8F0",
    borderRadius: 2,
  },
  progressFill: {
    height: 3,
    backgroundColor: "#10B981",
    borderRadius: 2,
  },

  // ── Input Section ──
  inputSection: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  inputRow: {
    marginBottom: 10,
  },
  input: {
    height: 52,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#0F172A",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
  },
  inputEditing: {
    borderColor: "#F59E0B",
    backgroundColor: "#FFFBEB",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  btnAdd: {
    backgroundColor: "#3B82F6",
  },
  btnAddPressed: {
    backgroundColor: "#2563EB",
  },
  btnAddText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  btnSave: {
    backgroundColor: "#F59E0B",
    flex: 2,
  },
  btnSavePressed: {
    backgroundColor: "#D97706",
  },
  btnSaveText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  btnCancel: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    flex: 1,
  },
  btnCancelPressed: {
    backgroundColor: "#F1F5F9",
  },
  btnCancelText: {
    color: "#64748B",
    fontSize: 15,
    fontWeight: "600",
  },
  btnDisabled: {
    opacity: 0.45,
  },

  // ── Task List ──
  taskList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskListContent: {
    paddingBottom: 40,
    paddingTop: 4,
  },

  // ── Empty State ──
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#94A3B8",
    textAlign: "center",
    lineHeight: 20,
  },

  // ── Task Card ──
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    paddingLeft: 12,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#64748B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  taskCardCompleted: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
  },
  taskCardEditing: {
    borderColor: "#F59E0B",
    borderWidth: 1.5,
  },

  // ── Checkbox ──
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  // ── Task Content ──
  taskContent: {
    flex: 1,
    marginRight: 8,
  },
  taskText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1E293B",
    lineHeight: 21,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },
  taskTime: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 3,
  },

  // ── Action Buttons ──
  taskActions: {
    flexDirection: "row",
    gap: 4,
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  actionBtnPressed: {
    backgroundColor: "#E2E8F0",
  },
  actionBtnEditIcon: {
    fontSize: 15,
  },
  actionBtnDeleteIcon: {
    fontSize: 15,
  },
});
