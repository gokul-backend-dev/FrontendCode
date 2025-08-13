import React, { createContext, useContext, useState, useEffect } from "react";
import { ticketsAPI } from "../api/axiosclient";

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  console.log(tickets);

  useEffect(() => {
    getAllTickets();
  }, []);

  const saveUsers = (newUsers) => {
    setUsers(newUsers);
    localStorage.setItem("users", JSON.stringify(newUsers));
  };

  // Ticket CRUD operations
  const createTicket = async (ticketData) => {
    const newTicket = {
      ...ticketData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const response = await ticketsAPI.create(newTicket);
    if (response) {
      getAllTickets();
      return { success: true };
    }
    return { success: false };
  };

  const updateTicket = async (id, updates) => {
    const response = await ticketsAPI.update(id, updates);
    if (response) {
      getAllTickets();
      return { success: true };
    }
    return { success: false };
  };

  const deleteTicket = async (id) => {
    const response = await ticketsAPI.delete(id);
    if (response) {
      getAllTickets();
      return { success: true };
    }
    return { success: false };
  };
  const getAllTickets = async () => {
    const response = await ticketsAPI.getAll();
    if (response) {
      setTickets(response?.data?.tickets);
      return { success: true };
    }
    return { success: false };
  };
  // User CRUD operations
  const createUser = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date(),
      status: "active",
    };
    const newUsers = [...users, newUser];
    saveUsers(newUsers);
    return newUser;
  };

  const updateUser = async (id, updateData) => {
    const response = await authAPI.updateProfile(id, updateData);
    if (response.data) {
      setUser(response.data);
    } else {
      setUser(null);
    }
    return { success: true };
  };

  const deleteUser = (id) => {
    const newUsers = users.filter((user) => user.id !== id);
    saveUsers(newUsers);

    // Also remove tickets assigned to this user
    const newTickets = tickets.map((ticket) =>
      ticket.assignedTo === id ? { ...ticket, assignedTo: null } : ticket
    );
    saveTickets(newTickets);
  };

  const value = {
    tickets,
    users,
    createTicket,
    updateTicket,
    deleteTicket,
    createUser,
    updateUser,
    deleteUser,
    getAllTickets,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
