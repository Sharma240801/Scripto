import React from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { useGetTodosQuery } from "../redux/todoApi";
import { useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TodoListScreen() {
  const { data, isLoading, refetch } = useGetTodosQuery();
  const dispatch = useDispatch();
  const inset = useSafeAreaInsets();

  console.log('===========', data);

  const onLogout = async () => {
    await AsyncStorage.removeItem("user");
    dispatch(logout());
  };

  return (
    <View style={{ flex: 1, padding: 20, top: inset.top, bottom: inset.bottom }}>
      <TouchableOpacity style={styles.logout} onPress={onLogout}>
        <Text style={{ color: "#fff" }}>Logout</Text>
      </TouchableOpacity>

      {isLoading && <ActivityIndicator size="large" />}

      {!isLoading && (
        <FlatList
          data={data}
          onRefresh={refetch}
          refreshing={isLoading}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text>{item.todo}</Text>
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f1f1f1",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
  },
  logout: {
    backgroundColor: "red",
    padding: 10,
    alignSelf: "flex-end",
    borderRadius: 8,
    marginBottom: 10,
  },
});
