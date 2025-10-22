import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { getPosts, deletePost } from "../service/postService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomModal from "../components/CustomModal";

export default function Home({ navigation }) {
  const [posts, setPosts] = useState([
    { id: 1, content: " Welcome to SocialApp — your new social space!" },
    { id: 2, content: " Create your first post and start connecting!" },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const fetchPosts = async () => {
    try {
      const res = await getPosts();
      if (res?.posts?.length) {
        setPosts((prev) => [...prev, ...res.posts]);
      }
    } catch {
      setModalMessage("Failed to load posts");
      setModalVisible(true);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchPosts);
    return unsubscribe;
  }, [navigation]);

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setModalMessage("Failed to delete post");
      setModalVisible(true);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    navigation.replace("Login");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate("CreatePost")}
        style={[styles.button, { backgroundColor: "#007bff" }]}
      >
        <Text style={styles.buttonText}>Create Post</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogout}
        style={[styles.button, { backgroundColor: "#dc3545" }]}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <Text style={styles.postText}>{item.content}</Text>
            <TouchableOpacity
              onPress={() => handleDelete(item.id)}
              style={styles.deleteButton}
            >
              <Text style={{ color: "white", textAlign: "center" }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <CustomModal
        visible={modalVisible}
        message={modalMessage}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, backgroundColor: "#f7f9fc" },
  button: { padding: 12, borderRadius: 8, marginBottom: 10 },
  buttonText: { color: "white", textAlign: "center", fontWeight: "bold" },
  postCard: { backgroundColor: "white", padding: 15, marginBottom: 10, borderRadius: 8, elevation: 1 },
  postText: { fontSize: 16, marginBottom: 8 },
  deleteButton: { backgroundColor: "#dc3545", paddingVertical: 6, borderRadius: 6 },
});
