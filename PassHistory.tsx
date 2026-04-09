import { useState } from 'react';
import { useGatePass } from '../context/GatePassContext';
import { Link } from 'react-router';
import { Search, Calendar, UserCheck, Package, Car, Download } from 'lucide-react';
import { format } from 'date-fns';

const PassHistory = () => {
  const { passes } = useGatePass();
  const [searchTerm, setSearchTerm] = useState('');

  const completedPasses = passes.filter(p => p.status === 'completed' || p.status === 'rejected');

  const filteredPasses = completedPasses.filter(pass => {
    const matchesSearch = 
      pass.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.visitorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.materialDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pass.purpose.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visitor': return <UserCheck className="w-4 h-4" />;
      case 'material': return <Package className="w-4 h-4" />;
      case 'vehicle': return <Car className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pass History</h1>
        <p className="text-gray-500 mt-1">
          Archive of all completed and rejected passes ({filteredPasses.length} records)
        </p>
      </div>

      {/* Search and Export */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      {/* History Table */}
      {filteredPasses.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No history found</h3>
          <p className="text-gray-500">Completed passes will appear here</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pass ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Host
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check In/Out
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPasses.map((pass) => (
                  <tr key={pass.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono font-semibold text-gray-900">{pass.id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="text-gray-500">
                          {getTypeIcon(pass.type)}
                        </div>
                        <span className="text-sm text-gray-900 capitalize">{pass.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">
                          {pass.visitorName || pass.materialDescription?.substring(0, 30) || pass.vehicleNumber}
                          {pass.materialDescription && pass.materialDescription.length > 30 && '...'}
                        </p>
                        <p className="text-gray-500 truncate max-w-xs">{pass.purpose}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <p className="text-gray-900">{pass.hostName}</p>
                        <p className="text-gray-500">{pass.hostDepartment}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        {pass.checkInTime && (
                          <p className="text-gray-900">
                            In: {format(new Date(pass.checkInTime), 'hh:mm a')}
                          </p>
                        )}
                        {pass.checkOutTime && (
                          <p className="text-gray-900">
                            Out: {format(new Date(pass.checkOutTime), 'hh:mm a')}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pass.status)}`}>
                        {pass.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        to={`/pass/${pass.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-200">
            {filteredPasses.map((pass) => (
              <div key={pass.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="text-gray-500">
                      {getTypeIcon(pass.type)}
                    </div>
                    <div>
                      <p className="font-mono font-semibold text-gray-900">{pass.id}</p>
                      <p className="text-xs text-gray-500 capitalize">{pass.type} Pass</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pass.status)}`}>
                    {pass.status}
                  </span>
                </div>
                <div className="space-y-2 mb-3">
                  <p className="font-medium text-gray-900">
                    {pass.visitorName || pass.materialDescription || pass.vehicleNumber}
                  </p>
                  <p className="text-sm text-gray-600">{pass.purpose}</p>
                  <div className="text-sm text-gray-500">
                    Host: {pass.hostName} • {pass.hostDepartment}
                  </div>
                  {pass.checkInTime && pass.checkOutTime && (
                    <div className="text-sm text-gray-500">
                      {format(new Date(pass.checkInTime), 'hh:mm a')} - {format(new Date(pass.checkOutTime), 'hh:mm a')}
                    </div>
                  )}
                </div>
                <Link
                  to={`/pass/${pass.id}`}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PassHistory;
