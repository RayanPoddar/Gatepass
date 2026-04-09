import { useState } from 'react';
import { useGatePass } from '../context/GatePassContext';
import { Link } from 'react-router';
import { Search, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, Package, Car } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

const SecurityCheckpoint = () => {
  const { passes, checkIn, checkOut } = useGatePass();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPass, setSelectedPass] = useState<string | null>(null);

  const handleSearch = () => {
    const pass = passes.find(p => 
      p.id.toLowerCase() === searchTerm.toLowerCase() ||
      p.visitorName?.toLowerCase() === searchTerm.toLowerCase() ||
      p.vehicleNumber?.toLowerCase() === searchTerm.toLowerCase()
    );
    
    if (pass) {
      setSelectedPass(pass.id);
    } else {
      toast.error('Pass not found');
      setSelectedPass(null);
    }
  };

  const handleCheckIn = (id: string) => {
    checkIn(id);
    toast.success('Checked in successfully!');
    setSearchTerm('');
    setSelectedPass(null);
  };

  const handleCheckOut = (id: string) => {
    checkOut(id);
    toast.success('Checked out successfully!');
    setSearchTerm('');
    setSelectedPass(null);
  };

  const currentPass = selectedPass ? passes.find(p => p.id === selectedPass) : null;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visitor': return <UserCheck className="w-6 h-6" />;
      case 'material': return <Package className="w-6 h-6" />;
      case 'vehicle': return <Car className="w-6 h-6" />;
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

  const isPassValid = (pass: any) => {
    const now = new Date();
    const validFrom = new Date(pass.validFrom);
    const validUntil = new Date(pass.validUntil);
    return now >= validFrom && now <= validUntil;
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Security Checkpoint</h1>
        <p className="text-gray-500 mt-1">Verify and process gate pass entry/exit</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Scan or Search Gate Pass</h2>
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Enter Pass ID, Visitor Name, or Vehicle Number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Search
          </button>
        </div>
      </div>

      {/* Pass Details */}
      {currentPass ? (
        <div className="bg-white rounded-xl border-2 border-blue-300 overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {currentPass.visitorName || currentPass.materialDescription || currentPass.vehicleNumber}
                </h2>
                <p className="text-blue-100">
                  Pass ID: <span className="font-mono font-semibold">{currentPass.id}</span>
                </p>
              </div>
              <div className={`px-4 py-2 rounded-lg font-semibold ${getTypeColor(currentPass.type)} text-lg`}>
                {currentPass.type.toUpperCase()}
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Validity Status */}
            {currentPass.status === 'pending' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-1">Pending Approval</h3>
                  <p className="text-sm text-yellow-800">This pass is awaiting security approval.</p>
                </div>
              </div>
            )}

            {currentPass.status === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-1">Pass Rejected</h3>
                  <p className="text-sm text-red-800">This pass has been rejected. Entry not allowed.</p>
                </div>
              </div>
            )}

            {!isPassValid(currentPass) && currentPass.status !== 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-1">Pass Expired or Not Yet Valid</h3>
                  <p className="text-sm text-red-800">This pass is outside its validity period.</p>
                </div>
              </div>
            )}

            {isPassValid(currentPass) && (currentPass.status === 'approved' || currentPass.status === 'active') && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-1">Pass Valid</h3>
                  <p className="text-sm text-green-800">This pass is approved and within validity period.</p>
                </div>
              </div>
            )}

            {/* Pass Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Pass Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Purpose:</span>
                    <span className="font-medium text-gray-900">{currentPass.purpose}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Host:</span>
                    <span className="font-medium text-gray-900">{currentPass.hostName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Department:</span>
                    <span className="font-medium text-gray-900">{currentPass.hostDepartment}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Validity</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">From:</span>
                    <span className="font-medium text-gray-900">
                      {format(new Date(currentPass.validFrom), 'MMM dd, hh:mm a')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Until:</span>
                    <span className="font-medium text-gray-900">
                      {format(new Date(currentPass.validUntil), 'MMM dd, hh:mm a')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Status:</span>
                    <span className="font-medium text-gray-900 capitalize">{currentPass.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Type-specific Information */}
            {currentPass.type === 'visitor' && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Visitor Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentPass.visitorCompany && (
                    <div>
                      <span className="text-sm text-gray-500">Company:</span>
                      <p className="font-medium text-gray-900">{currentPass.visitorCompany}</p>
                    </div>
                  )}
                  {currentPass.visitorPhone && (
                    <div>
                      <span className="text-sm text-gray-500">Phone:</span>
                      <p className="font-medium text-gray-900">{currentPass.visitorPhone}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentPass.type === 'vehicle' && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Vehicle Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <span className="text-sm text-gray-500">Vehicle Number:</span>
                    <p className="font-medium text-gray-900">{currentPass.vehicleNumber}</p>
                  </div>
                  {currentPass.vehicleType && (
                    <div>
                      <span className="text-sm text-gray-500">Type:</span>
                      <p className="font-medium text-gray-900">{currentPass.vehicleType}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Check In/Out History */}
            {(currentPass.checkInTime || currentPass.checkOutTime) && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Access Log</h3>
                <div className="space-y-2">
                  {currentPass.checkInTime && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-600">Check In:</span>
                      <span className="font-medium text-gray-900">
                        {format(new Date(currentPass.checkInTime), 'MMM dd, yyyy • hh:mm a')}
                      </span>
                    </div>
                  )}
                  {currentPass.checkOutTime && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-600">Check Out:</span>
                      <span className="font-medium text-gray-900">
                        {format(new Date(currentPass.checkOutTime), 'MMM dd, yyyy • hh:mm a')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              {(currentPass.status === 'approved' || currentPass.status === 'active') && isPassValid(currentPass) && (
                <>
                  {!currentPass.checkInTime && (
                    <button
                      onClick={() => handleCheckIn(currentPass.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg"
                    >
                      <CheckCircle className="w-6 h-6" />
                      Check In
                    </button>
                  )}
                  {currentPass.checkInTime && !currentPass.checkOutTime && (
                    <button
                      onClick={() => handleCheckOut(currentPass.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
                    >
                      <CheckCircle className="w-6 h-6" />
                      Check Out
                    </button>
                  )}
                </>
              )}
              <Link
                to={`/pass/${currentPass.id}`}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-lg"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">No Pass Selected</h3>
          <p className="text-gray-500">Search for a gate pass to verify and process entry/exit</p>
        </div>
      )}
    </div>
  );
};

export default SecurityCheckpoint;
