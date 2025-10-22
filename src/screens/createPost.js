import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { createPost } from "../service/postService";
import CustomModal from "../components/CustomModal";

export default function CreatePost({ navigation }) {
  const [content, setContent] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handlePost = async () => {
    if (!content.trim()) {
      setModalMessage("Post content cannot be empty!");
      setModalVisible(true);
      return;
    }

    try {
      await createPost({ content });
      setModalMessage("Post created successfully!");
      setModalVisible(true);
    } catch (err) {
      setModalMessage(err.response?.data?.message || "Failed to create post");
      setModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a Post</Text>

      <TextInput
        placeholder="What's on your mind?"
        value={content}
        onChangeText={setContent}
        style={styles.input}
        multiline
      />

      <TouchableOpacity onPress={handlePost} style={styles.button}>
        <Text style={styles.buttonText}>Post</Text>
      </TouchableOpacity>

      <CustomModal
        visible={modalVisible}
        message={modalMessage}
        onClose={() => {
          setModalVisible(false);
          if (modalMessage.includes("successfully")) navigation.goBack();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f7f9fc"
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8, 
    height: 120,
    padding: 10,
    backgroundColor: "#fff",
    marginBottom: 20
  },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold"
  },
});
