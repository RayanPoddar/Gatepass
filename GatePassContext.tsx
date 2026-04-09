import React, { createContext, useContext, useState, ReactNode } from 'react';

export type PassType = 'visitor' | 'material' | 'vehicle';
export type PassStatus = 'pending' | 'approved' | 'active' | 'completed' | 'rejected';

export interface GatePass {
  id: string;
  type: PassType;
  status: PassStatus;
  visitorName?: string;
  visitorCompany?: string;
  visitorPhone?: string;
  visitorEmail?: string;
  materialDescription?: string;
  vehicleNumber?: string;
  vehicleType?: string;
  purpose: string;
  hostName: string;
  hostDepartment: string;
  validFrom: string;
  validUntil: string;
  checkInTime?: string;
  checkOutTime?: string;
  createdAt: string;
  createdBy: string;
  securityNotes?: string;
}

interface GatePassContextType {
  passes: GatePass[];
  addPass: (pass: Omit<GatePass, 'id' | 'createdAt'>) => void;
  updatePass: (id: string, updates: Partial<GatePass>) => void;
  getPassById: (id: string) => GatePass | undefined;
  checkIn: (id: string) => void;
  checkOut: (id: string) => void;
}

const GatePassContext = createContext<GatePassContextType | undefined>(undefined);

// Mock initial data
const initialPasses: GatePass[] = [
  {
    id: 'GP001',
    type: 'visitor',
    status: 'active',
    visitorName: 'John Smith',
    visitorCompany: 'Tech Solutions Inc.',
    visitorPhone: '+1 234-567-8900',
    visitorEmail: 'john.smith@techsolutions.com',
    purpose: 'Business meeting with product team',
    hostName: 'Sarah Johnson',
    hostDepartment: 'Product Development',
    validFrom: '2026-04-09T09:00',
    validUntil: '2026-04-09T17:00',
    checkInTime: '2026-04-09T09:15',
    createdAt: '2026-04-08T14:30',
    createdBy: 'Sarah Johnson',
  },
  {
    id: 'GP002',
    type: 'material',
    status: 'pending',
    materialDescription: 'Office furniture - 5 desks, 10 chairs',
    purpose: 'New office setup - 3rd floor',
    hostName: 'Michael Chen',
    hostDepartment: 'Administration',
    validFrom: '2026-04-10T10:00',
    validUntil: '2026-04-10T16:00',
    createdAt: '2026-04-09T08:00',
    createdBy: 'Michael Chen',
  },
  {
    id: 'GP003',
    type: 'vehicle',
    status: 'completed',
    vehicleNumber: 'AB-1234-CD',
    vehicleType: 'Delivery Van',
    purpose: 'Equipment delivery',
    hostName: 'David Williams',
    hostDepartment: 'IT Department',
    validFrom: '2026-04-08T14:00',
    validUntil: '2026-04-08T15:00',
    checkInTime: '2026-04-08T14:05',
    checkOutTime: '2026-04-08T14:45',
    createdAt: '2026-04-08T10:00',
    createdBy: 'David Williams',
  },
  {
    id: 'GP004',
    type: 'visitor',
    status: 'active',
    visitorName: 'Emily Davis',
    visitorCompany: 'Marketing Pro',
    visitorPhone: '+1 234-567-8901',
    visitorEmail: 'emily.davis@marketingpro.com',
    purpose: 'Marketing campaign discussion',
    hostName: 'Lisa Anderson',
    hostDepartment: 'Marketing',
    validFrom: '2026-04-09T11:00',
    validUntil: '2026-04-09T15:00',
    checkInTime: '2026-04-09T11:10',
    createdAt: '2026-04-09T09:00',
    createdBy: 'Lisa Anderson',
  },
  {
    id: 'GP005',
    type: 'visitor',
    status: 'approved',
    visitorName: 'Robert Brown',
    visitorCompany: 'Consulting Partners',
    visitorPhone: '+1 234-567-8902',
    visitorEmail: 'robert.brown@consultingpartners.com',
    purpose: 'Quarterly review meeting',
    hostName: 'James Wilson',
    hostDepartment: 'Finance',
    validFrom: '2026-04-09T15:00',
    validUntil: '2026-04-09T18:00',
    createdAt: '2026-04-09T10:30',
    createdBy: 'James Wilson',
  },
];

export const GatePassProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [passes, setPasses] = useState<GatePass[]>(initialPasses);

  const addPass = (pass: Omit<GatePass, 'id' | 'createdAt'>) => {
    const newPass: GatePass = {
      ...pass,
      id: `GP${String(passes.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    setPasses([newPass, ...passes]);
  };

  const updatePass = (id: string, updates: Partial<GatePass>) => {
    setPasses(passes.map(pass => 
      pass.id === id ? { ...pass, ...updates } : pass
    ));
  };

  const getPassById = (id: string) => {
    return passes.find(pass => pass.id === id);
  };

  const checkIn = (id: string) => {
    updatePass(id, {
      status: 'active',
      checkInTime: new Date().toISOString(),
    });
  };

  const checkOut = (id: string) => {
    updatePass(id, {
      status: 'completed',
      checkOutTime: new Date().toISOString(),
    });
  };

  return (
    <GatePassContext.Provider
      value={{ passes, addPass, updatePass, getPassById, checkIn, checkOut }}
    >
      {children}
    </GatePassContext.Provider>
  );
};

export const useGatePass = () => {
  const context = useContext(GatePassContext);
  if (!context) {
    throw new Error('useGatePass must be used within GatePassProvider');
  }
  return context;
};
