import { useUser } from "@clerk/clerk-expo";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactions } from "../../redux/transactionSlice";
const Transactions = () => {
  const {user}=useUser()
  const dispatch=useDispatch()
  const {list}=useSelector((state)=>state.transactions)
 useEffect(() => {
    if (!user?.id) return;
  
    dispatch(fetchTransactions(user.id));
  }, [user, dispatch]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Transactions</Text>
      <FlatList
      showsVerticalScrollIndicator={false}
          data={list}
          keyExtractor={(item) => item._id}
          renderItem={({item}) => (
            <TouchableOpacity>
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
  )
}

export default Transactions

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20,
    backgroundColor:"#f8f9fa"
  },
  header:{
    fontSize:20,
    fontWeight:"700",
    marginBottom:20
  },
 transactionRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    borderWidth:1,
    borderColor:"#ddd",
    padding:15,
    borderRadius:10,
    marginBottom:12,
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
  }

})