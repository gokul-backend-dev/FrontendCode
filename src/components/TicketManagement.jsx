import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  User,
  Calendar,
  Flag,
  CircleUser,
  Mail,
} from "lucide-react";
import { format } from "date-fns";
import { authAPI } from "../api/axiosclient";
import { toast } from "react-toastify";

const TicketManagement = () => {
  const { user, hasPermission } = useAuth();
  const { tickets, users, createTicket, updateTicket, deleteTicket } =
    useData();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);

  const handleCreateTicket = async (ticketData) => {
    try {
      let status;
      status = await createTicket({
        ...ticketData,
        createdBy: user?.id,
        status: "open",
      });
      if (status.success) {
        setShowCreateModal(false);
        toast.success("Ticket created successfully");
      } else {
        toast.error("Failed to create ticket");
      }
    } catch (error) {
      toast.error("Failed to create ticket");
    }
  };

  const handleUpdateTicket = async (id, updates) => {
    try {
      let status;
      status = await updateTicket(id, updates);
      if (status.success) {
        setEditingTicket(null);
        toast.success("Ticket updated successfully");
      } else {
        toast.error("Failed to update ticket");
      }
    } catch (error) {
      toast.error("Failed to update ticket");
    }
  };

  const handleDeleteTicket = async (id) => {
    try {
      let status;
      status = await deleteTicket(id);
      if (status.success) {
        toast.success("Ticket deleted successfully");
      } else {
        toast.error("Failed to delete ticket");
      }
    } catch (error) {
      toast.error("Failed to delete ticket");
    }
  };

  const canEditTicket = (ticket) => {
    if (hasPermission("edit_tickets")) return true;
    if (
      hasPermission("edit_own_tickets") &&
      (ticket.createdBy === user?.id || ticket.assignedTo === user?.id)
    )
      return true;
    return false;
  };

  const canDeleteTicket = (ticket) => {
    return hasPermission("delete_tickets");
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5" />;
      case "in-progress":
        return <Clock className="h-5 w-5" />;
      case "open":
        return <AlertCircle className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "open":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tickets</h1>
          <p className="text-gray-600">
            {user?.role === "admin"
              ? "Manage all tickets in the system"
              : "Manage your assigned and created tickets"}
          </p>
        </div>
        {hasPermission("create_tickets") && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-2 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 shadow-sm"
          >
            <Plus className="h-5 w-5" />
            <span>Create Ticket</span>
          </button>
        )}
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ticket
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created At
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    No tickets found.
                  </td>
                </tr>
              ) : (
                <>
                  {" "}
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {ticket.title}
                          </div>
                          <div className="text-sm text-gray-500 line-clamp-2">
                            {ticket.description}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            ticket.status
                          )}`}
                        >
                          {ticket.status.replace("-", " ")}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(
                            ticket.priority
                          )}`}
                        >
                          {ticket.priority.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <CircleUser className="size-6" color={"teal"} />
                          <div className="text-sm font-medium text-gray-900">
                            {ticket.assignedTo.firstName}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <CircleUser className="size-6" color={"teal"} />
                          <div className="text-sm font-medium text-gray-900">
                            {ticket.createdBy.firstName}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {format(new Date(ticket.createdAt), "MMM d, yyyy")}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {/* Quick Status Actions for Users */}
                          {user?.role === "user" && canEditTicket(ticket) && (
                            <>
                              {ticket.status === "open" && (
                                <button
                                  onClick={() =>
                                    handleUpdateTicket(ticket._id, {
                                      status: "in-progress",
                                    })
                                  }
                                  className="text-yellow-600 hover:text-yellow-700 text-xs font-medium"
                                >
                                  Start
                                </button>
                              )}
                              {ticket.status !== "completed" && (
                                <button
                                  onClick={() =>
                                    handleUpdateTicket(ticket._id, {
                                      status: "completed",
                                    })
                                  }
                                  className="text-green-600 hover:text-green-700 text-xs font-medium"
                                >
                                  Complete
                                </button>
                              )}
                            </>
                          )}

                          {/* Admin Actions */}
                          {hasPermission("edit_tickets") && (
                            <button
                              onClick={() => setEditingTicket(ticket)}
                              className="text-gray-400 hover:text-blue-600 p-1"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                          )}
                          {hasPermission("view_tickets") &&
                            user?.role === "user" && (
                              <button
                                onClick={() => setEditingTicket(ticket)}
                                className="text-gray-400 hover:text-blue-600 p-1"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                            )}
                          {canDeleteTicket(ticket) && (
                            <button
                              onClick={() => handleDeleteTicket(ticket._id)}
                              className="text-gray-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {(showCreateModal || editingTicket) && (
        <TicketModal
          ticket={editingTicket}
          users={users}
          onSave={
            editingTicket
              ? (updates) => handleUpdateTicket(editingTicket._id, updates)
              : handleCreateTicket
          }
          onClose={() => {
            setShowCreateModal(false);
            setEditingTicket(null);
          }}
        />
      )}
    </div>
  );
};

const TicketModal = ({ ticket, users, onSave, onClose }) => {
  const { usersData } = useAuth();

  const [formData, setFormData] = useState({
    title: ticket?.title,
    description: ticket?.description,
    priority: ticket?.priority,
    assignedTo: ticket?.assignedTo,
    status: ticket?.status,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-xl max-h-full overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {ticket ? "Edit Ticket" : "Create New Ticket"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter ticket title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe the issue or task in detail"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              > <option value="">Select Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {ticket && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                > <option value="">Select Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Assign to
            </label>
            <select
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select assignee</option>
              {usersData.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.firstName}
                </option>
              ))}
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              {ticket ? "Update Ticket" : "Create Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketManagement;
