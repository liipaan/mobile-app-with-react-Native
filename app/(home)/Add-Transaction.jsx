import { useState } from "react";
import { useUser } from "@clerk/clerk-expo";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import {addTransaction, fetchSummary } from "../../redux/transactionSlice";

const AddTransaction = () => {
  const user = useUser();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const dispatch = useDispatch();
  const handleSubmit=async()=>{
  if (!title || !amount) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    try {
      const transaction = {
        title,
        amount: parseFloat(amount),
        type,
        userId: user.user.id,
      };

      dispatch(addTransaction(transaction));
      dispatch(fetchSummary(user.user.id));
      setTitle("");
      setAmount("");
      setType("income");
      router.push("/(home)/");
    } catch (error) {
      
      Alert.alert("Error", error.message || "Failed to add transaction");
    }

  }
  return (
    <View style={styles.container}>
      <Text style={styles.header}>AddTransaction</Text>
      <TextInput
        placeholder="Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Amount"
        style={styles.input}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "income" && styles.typeButtonActiveIncome,
          ]}
          onPress={() => setType("income")}
        >
          <Text>Income</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "expense" && styles.typeButtonActiveExpense,
          ]}
          onPress={() => setType("expense")}
        >
          <Text>Expense</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={handleSubmit} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddTransaction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    color: "#1a1a1a",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  typeSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 5,
  },
  typeButtonActiveIncome: {
    backgroundColor: "#d1fae5",
  },
  typeButtonActiveExpense: {
    backgroundColor: "#fee2e2",
  },
  addButton: {
    backgroundColor: "#2563ed",
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 10,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
  },
});
