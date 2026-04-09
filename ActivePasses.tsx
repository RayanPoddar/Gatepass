import { useState } from 'react';
import { useGatePass } from '../context/GatePassContext';
import { Link } from 'react-router';
import { Search, Filter, UserCheck, Package, Car, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const ActivePasses = () => {
  const { passes } = useGatePass();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const activePasses = passes.filter(p => 
    p.status === 'active' || p.status === 'pending' || p.status === 'approved'
  );

  const filteredPasses = activePasses.filter(pass => {
    const matchesSearch = 
      pass.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.visitorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.materialDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || pass.type === filterType;
    const matchesStatus = filterStatus === 'all' || pass.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'visitor': return 'bg-blue-50 text-blue-600';
      case 'material': return 'bg-purple-50 text-purple-600';
      case 'vehicle': return 'bg-orange-50 text-orange-600';
      default: return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Active Gate Passes</h1>
        <p className="text-gray-500 mt-1">
          Manage and monitor all active passes ({filteredPasses.length} passes)
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search passes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Filter className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Types</option>
              <option value="visitor">Visitor</option>
              <option value="material">Material</option>
              <option value="vehicle">Vehicle</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="active">Active</option>
            </select>
          </div>
        </div>
      </div>

      {/* Passes Grid */}
      {filteredPasses.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No passes found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPasses.map((pass) => (
            <div
              key={pass.id}
              className="bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(pass.type)}`}>
                      {getTypeIcon(pass.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {pass.visitorName || pass.materialDescription?.substring(0, 30) || pass.vehicleNumber}
                        {pass.materialDescription && pass.materialDescription.length > 30 && '...'}
                      </h3>
                      <p className="text-sm text-gray-500 capitalize">{pass.type} Pass</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(pass.status)}`}>
                    {pass.status}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Pass ID:</span>
                    <span className="font-mono font-semibold text-gray-900">{pass.id}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Host:</span>
                    <span className="text-gray-900">{pass.hostName}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Department:</span>
                    <span className="text-gray-900">{pass.hostDepartment}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Valid Until:</span>
                    <span className="text-gray-900">
                      {format(new Date(pass.validUntil), 'MMM dd, hh:mm a')}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">Purpose:</span> {pass.purpose}
                  </p>
                  <Link
                    to={`/pass/${pass.id}`}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivePasses;
