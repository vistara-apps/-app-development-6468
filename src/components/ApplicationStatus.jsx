import React from 'react';
import { Clock, CheckCircle, XCircle, FileText } from 'lucide-react';

const ApplicationStatus = ({ applications }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  if (!applications.length) {
    return (
      <div className="text-center py-8">
        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="app-heading mb-2">No Applications Yet</h3>
        <p className="app-body text-app-text-secondary">
          Start browsing pets and submit applications to see them here.
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <h2 className="app-heading">Your Applications</h2>
      
      <div className="space-y-3">
        {applications.map((application) => (
          <div
            key={application.applicationId}
            className="bg-app-surface rounded-app-lg p-4 shadow-app-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(application.status)}
                  <div>
                    <h3 className="font-semibold text-app-text-primary">
                      Application for {application.petName}
                    </h3>
                    <p className="app-caption">
                      Submitted {new Date(application.applicationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mb-2">
                  <span
                    className={`px-2 py-1 rounded-app-sm text-xs font-medium capitalize ${getStatusColor(application.status)}`}
                  >
                    {application.status}
                  </span>
                </div>
                
                {application.notes && (
                  <p className="app-body text-sm text-app-text-secondary">
                    {application.notes}
                  </p>
                )}
              </div>
              
              <div className="ml-4">
                <img
                  src={application.petImage}
                  alt={application.petName}
                  className="w-16 h-16 rounded-app-md object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicationStatus;