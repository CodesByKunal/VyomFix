export interface ProjectDocument {
  id: string;
  projectId: string;
  name: string;
  department: string;
  sharedDate: string;
  uploadedBy: string;
  fileType: string;
  fileSize: string;
  version: string;
  status: 'active' | 'archived';
}

export const mockProjectDocuments: Record<string, ProjectDocument[]> = {
  '1': [ // PSLV C58
    {
      id: 'doc1',
      projectId: '1',
      name: 'PSLV C58 Mission Overview.pdf',
      department: 'Propulsion Systems',
      sharedDate: '2026-02-05',
      uploadedBy: 'Dr. Ramesh Kumar',
      fileType: 'PDF',
      fileSize: '2.4 MB',
      version: 'v1.0',
      status: 'active',
    },
    {
      id: 'doc2',
      projectId: '1',
      name: 'Engine Specifications.xlsx',
      department: 'Propulsion Systems',
      sharedDate: '2026-02-03',
      uploadedBy: 'Eng. Rajesh Patel',
      fileType: 'Excel',
      fileSize: '1.1 MB',
      version: 'v2.1',
      status: 'active',
    },
    {
      id: 'doc3',
      projectId: '1',
      name: 'Flight Dynamics Report.docx',
      department: 'Flight Dynamics',
      sharedDate: '2026-02-08',
      uploadedBy: 'Dr. Anil Sharma',
      fileType: 'Word',
      fileSize: '3.2 MB',
      version: 'v1.5',
      status: 'active',
    },
    {
      id: 'doc4',
      projectId: '1',
      name: 'Avionics Integration Plan.pdf',
      department: 'Avionics & Control',
      sharedDate: '2026-02-01',
      uploadedBy: 'Vikram Singh',
      fileType: 'PDF',
      fileSize: '1.8 MB',
      version: 'v3.0',
      status: 'active',
    },
    {
      id: 'doc5',
      projectId: '1',
      name: 'Structural Design Analysis.pdf',
      department: 'Structural Integrity',
      sharedDate: '2026-01-28',
      uploadedBy: 'Dr. Meera Iyer',
      fileType: 'PDF',
      fileSize: '4.5 MB',
      version: 'v1.2',
      status: 'active',
    },
  ],
  '2': [ // Gaganyaan Module Testing
    {
      id: 'doc6',
      projectId: '2',
      name: 'Module Testing Protocol.pdf',
      department: 'Avionics & Control',
      sharedDate: '2026-02-07',
      uploadedBy: 'Dr. Priya Sharma',
      fileType: 'PDF',
      fileSize: '2.8 MB',
      version: 'v2.0',
      status: 'active',
    },
    {
      id: 'doc7',
      projectId: '2',
      name: 'Test Data Results Q1.xlsx',
      department: 'Avionics & Control',
      sharedDate: '2026-02-06',
      uploadedBy: 'Sunil Kumar',
      fileType: 'Excel',
      fileSize: '5.2 MB',
      version: 'v1.0',
      status: 'active',
    },
    {
      id: 'doc8',
      projectId: '2',
      name: 'Safety Certification Report.pdf',
      department: 'Flight Dynamics',
      sharedDate: '2026-02-02',
      uploadedBy: 'Dr. Vikram Shah',
      fileType: 'PDF',
      fileSize: '3.1 MB',
      version: 'v1.8',
      status: 'active',
    },
  ],
  '3': [ // NavIC Expansion Phase-3
    {
      id: 'doc9',
      projectId: '3',
      name: 'NavIC Constellation Update.pdf',
      department: 'Flight Dynamics',
      sharedDate: '2026-02-04',
      uploadedBy: 'Dr. Anil Desai',
      fileType: 'PDF',
      fileSize: '2.0 MB',
      version: 'v1.3',
      status: 'active',
    },
    {
      id: 'doc10',
      projectId: '3',
      name: 'Signal Processing Specs.docx',
      department: 'Avionics & Control',
      sharedDate: '2026-01-31',
      uploadedBy: 'Rajesh Yadav',
      fileType: 'Word',
      fileSize: '1.4 MB',
      version: 'v2.1',
      status: 'active',
    },
  ],
};
