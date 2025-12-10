import { fetchSummary, fetchTransactions,deleteTransaction } from "@/redux/transactionSlice";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,Modal,
  Pressable
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { MaterialCommunityIcons } from "@expo/vector-icons";
export default function Page() {
  const { user } = useUser();
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] =useState(false);
  const [selectedTransaction, setSelectedTransaction] =useState(null);
  const { list, balance, income, expenses } = useSelector(
    (state) => state.transactions
  );
  useEffect(() => {
    if (!user?.id) return;
    dispatch(fetchSummary(user.id));
    dispatch(fetchTransactions(user.id));
  }, [user, dispatch]);

  const handleDelete= async()=>{
    //dispatch delete action
    await dispatch(deleteTransaction({id: selectedTransaction?._id,userId:user.id}));
    setModalVisible(false);
    setSelectedTransaction(null);
    dispatch(fetchSummary(user.id));
  }
  return (
    <View style={styles.container}>
      {/* summary card */}
      <View style={styles.balanceCard}>
        <Text style={styles.label}>Total Balance</Text>
        <Text style={styles.balanceAmount}>$ {balance}</Text>
        <View style={styles.row}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Income</Text>
            <Text style={[styles.statusValue, { color: "#00971c" }]}>
              + $ {income}
            </Text>
          </View>
          <View style={styles.divider}></View>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>Expense</Text>
            <Text style={[styles.statusValue, { color: "#970000" }]}>
              {" "}
              - $ {expenses}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.transactionCard}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <FlatList
        showsVerticalScrollIndicator={false}
          data={list}
          keyExtractor={(item) => item._id}
          renderItem={({item}) => (
            <TouchableOpacity onLongPress={()=>{ setModalVisible(true); setSelectedTransaction(item);}}>
              <View style={styles.transactionRow}>
                <View style={styles.transactionLeft}>
                  <MaterialCommunityIcons name={item.type==="income"?"cash-plus":"cash-minus"} size={24} color={item.type==="income"?"#00c853":"#d50000"} />
                  <View>
                     <Text style={styles.transactionTitle}>{item.title}</Text>
                     <Text style={styles.transactionDate}>{new Date(item.date).toLocaleDateString()}</Text>
                  </View>
                </View>
                <Text style={[styles.transactionAmount,{color:item.type==="income"?"#00c853":"#d50000"}]}>{item.type==="income"?"+":"-"} ${item.amount.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>Delete Transaction</Text>
          <Text style={styles.modalText}> Are you sure you want to delete this transaction?</Text>
          <View style={styles.modalButtons}>
            <Pressable style={styles.btnCancel} onPress={()=>setModalVisible(false)}>
            <Text style={styles.btnCancelText}>Cancel</Text>
          </Pressable>
            <Pressable style={styles.btnDelete} onPress={handleDelete}>
            <Text style={styles.btnDeleteText}>Delete</Text>
          </Pressable>
          </View>

        </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  balanceCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#888",
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: "700",
    color: "#222",
    marginVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: "#ddd",
  },
  statusValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  statusItem: {
    flex: 1,
    alignItems: "center",
  },
  transactionCard: {
    flex: 1,
    marginTop: 20,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  transactionRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingVertical:12,
    borderBottomWidth:1,
    borderBottomColor:"#f0f0f0"
  },
  transactionLeft:{
    flexDirection:"row",
    alignItems:"center",
    gap:10
  },
  transactionTitle:{
    fontSize:16,
    fontWeight:"500"
  },
  transactionDate:{
    fontSize:12,
    color:"#888"
  },
  transactionAmount:{
    fontSize:16,
    fontWeight:"600"
  },

  modalOverlay:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"rgba(0,0,0,0.4)"
  },
  modalBox:{
    backgroundColor:"#fff",
    width:"80%",
    padding:20,
    borderRadius:8,
    elevation:5,
    shadowColor:"#000",
    shadowOffset:{width:0,height:2},
    shadowOpacity:0.3,
    shadowRadius:4
  },
  modalTitle:{
    fontSize:18,
    fontWeight:"700",
    marginBottom:5,
  },
  modalText:{
    fontSize:14,
    marginBottom:15,
    color:"#555"
  },
  modalButtons:{
    flexDirection:"row",
    justifyContent:"space-between",
    gap:10
  },
  btnCancel:{
    padding:10,
  },
  btnCancelText:{
    fontSize:16,
  },
  btnDelete:{
    padding:10,

  },
  btnDeleteText:{
    fontSize:16,
    color:"#d50000",
    fontWeight:"bold"
  }
});
