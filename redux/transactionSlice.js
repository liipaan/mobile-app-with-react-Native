import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { act } from "react";

const API_URL = "https://expense-app-backend-777v.onrender.com/api";

//async thunk
//fetch summary
export const fetchSummary = createAsyncThunk(
  "transaction/fetchSummary",
  async (userId) => {
    const res = await fetch(`${API_URL}/transaction/dashboard/${userId}`);
    const data = await res.json();
    return data;
  }
);

//fetchTransaction
export const fetchTransactions = createAsyncThunk(
  "transaction/fetchTransactions",
  async (userId) => {
    const res = await fetch(`${API_URL}/transaction/${userId}`);
    const data = await res.json();
    return data;
  }
);

//add transaction

export const addTransaction = createAsyncThunk(
  "transactions/addTransaction",
  async (transaction, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transaction),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to add transaction");
      }
      return await res.json();
    } catch (error) {
      console.error("Add transaction failed:", error.message);
      return rejectWithValue(error.message);
    }
  }
);

//delete transacetion
// In your transactionSlice.js or equivalent file:

export const deleteTransaction = createAsyncThunk(
  "transaction/deleteTransaction",
  // ✅ CORRECT SIGNATURE: Destructure the single argument {id, userId}
  async ({ id, userId }, thunkAPI) => { 
    const res = await fetch(`${API_URL}/transaction/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    
    if (!res.ok) {
      // Use rejectWithValue to handle API errors properly for Redux
      return thunkAPI.rejectWithValue("Failed to delete transaction"); 
    }

    return id; // Return the ID for the reducer to process
  }
);
//slice

const transactionSlice = createSlice({
  name: "transaction",
  initialState: {
    list: [],
    balance: 0,
    income: 0,
    expenses: 0,
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchSummary.fulfilled, (state, action) => {
        const { balance, income, expenses } = action.payload;

        state.balance = balance || 0;
        state.income = income || 0;
        state.expenses = expenses || 0;
      })
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        (state.list = action.payload), (state.loading = false);
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        (state.error = action.error.message), (state.loading = false);
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
        state.loading = false;
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.list = state.list.filter((t) => t._id !== action.payload);
      }).addCase(deleteTransaction.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export default transactionSlice.reducer;
