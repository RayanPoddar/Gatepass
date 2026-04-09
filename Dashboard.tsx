import { useGatePass } from '../context/GatePassContext';
import { Link } from 'react-router';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  ArrowRight,
  UserCheck,
  Package,
  Car
} from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const { passes } = useGatePass();

  const stats = {
    total: passes.length,
    active: passes.filter(p => p.status === 'active').length,
    pending: passes.filter(p => p.status === 'pending').length,
    completed: passes.filter(p => p.status === 'completed').length,
  };

  const recentPasses = passes.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visitor': return <UserCheck className="w-5 h-5" />;
      case 'material': return <Package className="w-5 h-5" />;
      case 'vehicle': return <Car className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's an overview of your gate pass system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Passes</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-sm">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-green-600">+12%</span>
            <span className="text-gray-500">from last week</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Active Now</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Currently checked in
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending Approval</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Awaiting security approval
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Completed</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-gray-600" />
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            This week
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Need to create a new gate pass?</h2>
        <p className="text-blue-100 mb-6">Generate visitor, material, or vehicle passes in seconds.</p>
        <Link 
          to="/create-pass"
          className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
        >
          Create New Pass
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Recent Passes */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Recent Gate Passes</h2>
            <p className="text-gray-500 text-sm mt-1">Latest activity in your system</p>
          </div>
          <Link 
            to="/active-passes"
            className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="divide-y divide-gray-200">
          {recentPasses.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No gate passes yet. Create your first pass to get started.
            </div>
          ) : (
            recentPasses.map((pass) => (
              <Link
                key={pass.id}
                to={`/pass/${pass.id}`}
                className="p-6 hover:bg-gray-50 transition-colors flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                  {getTypeIcon(pass.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {pass.visitorName || pass.materialDescription || pass.vehicleNumber}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pass.status)}`}>
                      {pass.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {pass.purpose} • Host: {pass.hostName}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {format(new Date(pass.createdAt), 'MMM dd, yyyy • hh:mm a')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Pass ID</p>
                  <p className="font-mono font-semibold text-gray-900">{pass.id}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
