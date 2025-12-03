import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { login } from "../redux/userSlice";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidePass, setHidePass] = useState(true);

  const onLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Email and Password required!");
      return;
    }

    const user = { email };
    await AsyncStorage.setItem("user", JSON.stringify(user));
    dispatch(login(user));
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Login</Text>

        {/* Email */}
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, {borderWidth: 1,}]}
        />

        {/* Password with Eye Icon */}
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Password"
            secureTextEntry={hidePass}
            value={password}
            onChangeText={setPassword}
            style={[styles.input, { flex: 1, marginTop: 0 }]}
          />

          <TouchableOpacity onPress={() => setHidePass(!hidePass)} style={{marginRight: 10, }}>
            <Icon
              name={hidePass ? "visibility-off" : "visibility"}
              size={24}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.btn} onPress={onLogin}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    // paddingHorizontal: 10,
    marginTop: 12,
  },
  btn: {
    backgroundColor: "purple",
    padding: 15,
    marginTop: 25,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
  },
});
