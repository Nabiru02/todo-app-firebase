import { db } from "../firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

// CREATE
export const addTodo = async (userId, text) => {
  await addDoc(collection(db, "users", userId, "todos"), {
    text,
    done: false,
    createdAt: Date.now(),
  });
};

// READ (REAL-TIME)
export const subscribeTodos = (userId, callback) => {
  const q = query(
    collection(db, "users", userId, "todos"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(data);
  });
};

// UPDATE (toggle done)
export const toggleTodo = async (userId, todo) => {
  const ref = doc(db, "users", userId, "todos", todo.id);

  await updateDoc(ref, {
    done: !todo.done,
  });
};

// DELETE
export const deleteTodo = async (userId, id) => {
  await deleteDoc(doc(db, "users", userId, "todos", id));
};