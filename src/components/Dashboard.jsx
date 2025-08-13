import React from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import {
  Ticket,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  TrendingUp,
  Calendar,
  User,
  ArrowUp,
  ArrowDown,
  TicketIcon,
} from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, hasPermission, dashboardStats } = useAuth();
  const navigate = useNavigate();
  const stats = {
    total: dashboardStats?.totalTickets || 0,
    open: dashboardStats?.openTickets || 0,
    inProgress: dashboardStats?.inProgressTickets || 0,
    completed: dashboardStats?.completedTickets || 0,
    totalUsers: dashboardStats.totalUserTicketCount || 0,
    highPriority: dashboardStats?.highPriorityTickets || 0,
    assignedToMe: dashboardStats?.totalUserTicketCount || 0,
    reopened: dashboardStats?.reopenTickets || 0,
  };

  // Chart data
  const statusChartData = [
    { name: "Open", value: stats.open, color: "#EF4444" },
    { name: "In Progress", value: stats.inProgress, color: "#F59E0B" },
    { name: "Completed", value: stats.completed, color: "#10B981" },
  ];

  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
    bgColor,
    trend,
    trendValue,
  }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
          {trend && (
            <div className="flex items-center space-x-1">
              {trend === "up" ? (
                <ArrowUp className="h-3 w-3 text-green-500" />
              ) : (
                <ArrowDown className="h-3 w-3 text-red-500" />
              )}
              <span
                className={`text-xs font-medium ${
                  trend === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {trendValue}%
              </span>
              <span className="text-xs text-gray-500">vs last week</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${bgColor}`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {user?.firstName}! 👋
            </h1>
            <p className="text-blue-100">
              {user?.role === "admin"
                ? `You have admin access. Managing ${stats.total} total tickets and ${stats.totalUsers} users.`
                : `You have ${stats.assignedToMe} tickets assigned to you and ${stats.total} total tickets.`}
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <Calendar className="h-8 w-8 text-white mb-2" />
              <p className="text-sm text-blue-100">Today</p>
              <p className="text-lg font-semibold">
                {format(new Date(), "MMM d")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tickets"
          value={stats.total}
          icon={Ticket}
          color="text-blue-600"
          bgColor="bg-blue-100"
          trend="up"
          trendValue="12"
        />
        <StatCard
          title="Open Tickets"
          value={stats.open}
          icon={AlertCircle}
          color="text-red-600"
          bgColor="bg-red-100"
          trend="down"
          trendValue="8"
        />
        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={Clock}
          color="text-yellow-600"
          bgColor="bg-yellow-100"
          trend="up"
          trendValue="15"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle}
          color="text-green-600"
          bgColor="bg-green-100"
          trend="up"
          trendValue="23"
        />
      </div>

      {/* Additional Stats for Users */}
      {user?.role !== "admin" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Assigned to Me"
            value={stats.assignedToMe}
            icon={User}
            color="text-purple-600"
            bgColor="bg-purple-100"
          />
          <StatCard
            title="High Priority"
            value={stats.highPriority}
            icon={AlertCircle}
            color="text-red-600"
            bgColor="bg-red-100"
          />
          <StatCard
            title="Completion Rate"
            value={`${
              stats.total > 0
                ? Math.round((stats.completed / stats.total) * 100)
                : 0
            }%`}
            icon={TrendingUp}
            color="text-teal-600"
            bgColor="bg-teal-100"
          />
        </div>
      )}

      {/* Admin Additional Stats */}
      {hasPermission("view_users") && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="text-purple-600"
            bgColor="bg-purple-100"
          />
          <StatCard
            title="Reopened Tickets"
            value={stats.reopened}
            icon={TicketIcon}
            color="text-purple-600"
            bgColor="bg-purple-100"
          />

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center">
              <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-3">Quick Actions</p>
              <div className="space-y-2">
                <button
                  onClick={() => navigate("/tickets")}
                  className="block w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
                >
                  Create Ticket
                </button>
                {hasPermission("create_users") && (
                  <button
                    onClick={() => navigate("/users")}
                    className="block w-full bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors duration-200 text-sm"
                  >
                    Add User
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
