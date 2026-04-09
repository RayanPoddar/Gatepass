import { useParams, useNavigate, Link } from 'react-router';
import { useGatePass } from '../context/GatePassContext';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Building2, 
  Phone, 
  Mail, 
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Printer,
  Download
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

const PassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPassById, updatePass } = useGatePass();

  const pass = getPassById(id || '');

  if (!pass) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pass Not Found</h2>
          <p className="text-gray-500 mb-6">The gate pass you're looking for doesn't exist.</p>
          <Link to="/active-passes" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Active Passes
          </Link>
        </div>
      </div>
    );
  }

  const handleApprove = () => {
    updatePass(pass.id, { status: 'approved' });
    toast.success('Gate pass approved successfully!');
  };

  const handleReject = () => {
    updatePass(pass.id, { status: 'rejected' });
    toast.error('Gate pass rejected');
  };

  const handlePrint = () => {
    toast.success('Printing gate pass...');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">Gate Pass Details</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(pass.status)}`}>
                {pass.status}
              </span>
            </div>
            <p className="text-gray-500">
              Pass ID: <span className="font-mono font-semibold text-gray-900">{pass.id}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Visitor/Material/Vehicle Info */}
          {pass.type === 'visitor' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Visitor Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Visitor Name</p>
                  <p className="font-medium text-gray-900">{pass.visitorName}</p>
                </div>
                {pass.visitorCompany && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Company</p>
                    <p className="font-medium text-gray-900">{pass.visitorCompany}</p>
                  </div>
                )}
                {pass.visitorPhone && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="font-medium text-gray-900">{pass.visitorPhone}</p>
                  </div>
                )}
                {pass.visitorEmail && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="font-medium text-gray-900">{pass.visitorEmail}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {pass.type === 'material' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Material Information
              </h2>
              <div>
                <p className="text-sm text-gray-500 mb-1">Description</p>
                <p className="font-medium text-gray-900">{pass.materialDescription}</p>
              </div>
            </div>
          )}

          {pass.type === 'vehicle' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Vehicle Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Vehicle Number</p>
                  <p className="font-medium text-gray-900">{pass.vehicleNumber}</p>
                </div>
                {pass.vehicleType && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Vehicle Type</p>
                    <p className="font-medium text-gray-900">{pass.vehicleType}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pass Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Pass Details
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Purpose of Visit</p>
                <p className="font-medium text-gray-900">{pass.purpose}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Host Name</p>
                  <p className="font-medium text-gray-900">{pass.hostName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Department</p>
                  <p className="font-medium text-gray-900">{pass.hostDepartment}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Validity Period */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Validity Period
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Valid From</p>
                <p className="font-medium text-gray-900">
                  {format(new Date(pass.validFrom), 'MMM dd, yyyy • hh:mm a')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Valid Until</p>
                <p className="font-medium text-gray-900">
                  {format(new Date(pass.validUntil), 'MMM dd, yyyy • hh:mm a')}
                </p>
              </div>
            </div>
          </div>

          {/* Check In/Out Times */}
          {(pass.checkInTime || pass.checkOutTime) && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Check In/Out Log
              </h2>
              <div className="space-y-3">
                {pass.checkInTime && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Check In</p>
                      <p className="text-sm text-gray-600">
                        {format(new Date(pass.checkInTime), 'MMM dd, yyyy • hh:mm a')}
                      </p>
                    </div>
                  </div>
                )}
                {pass.checkOutTime && (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Check Out</p>
                      <p className="text-sm text-gray-600">
                        {format(new Date(pass.checkOutTime), 'MMM dd, yyyy • hh:mm a')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          {pass.status === 'pending' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleApprove}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve Pass
                </button>
                <button
                  onClick={handleReject}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-medium"
                >
                  <XCircle className="w-5 h-5" />
                  Reject Pass
                </button>
              </div>
            </div>
          )}

          {/* Meta Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Meta Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 mb-1">Created At</p>
                <p className="text-sm font-medium text-gray-900">
                  {format(new Date(pass.createdAt), 'MMM dd, yyyy • hh:mm a')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Created By</p>
                <p className="text-sm font-medium text-gray-900">{pass.createdBy}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Pass Type</p>
                <p className="text-sm font-medium text-gray-900 capitalize">{pass.type}</p>
              </div>
            </div>
          </div>

          {/* Security Notes */}
          {pass.securityNotes && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Security Notes</h3>
              <p className="text-sm text-gray-700">{pass.securityNotes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PassDetails;
