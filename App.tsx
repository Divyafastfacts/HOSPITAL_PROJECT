import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { ConsultationView } from './components/ConsultationView.tsx';
import { NotesView } from './components/NotesView.tsx';
import { TemplatesView } from './components/TemplatesView.tsx';
import { SupportView } from './components/SupportView.tsx';
import { CustomNoteView } from './components/CustomNoteView.tsx';
import { PatientDetailsModal } from './components/PatientDetailsModal.tsx';
import { PatientDetails } from './types.ts';

type ViewType = 'dashboard' | 'consultation' | 'notes' | 'templates' | 'support' | 'custom-note';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [activePatient, setActivePatient] = useState<PatientDetails | undefined>(undefined);

  // Persistence for Session State
  useEffect(() => {
    try {
      const savedView = localStorage.getItem('app_currentView');
      const savedPatient = localStorage.getItem('app_activePatient');
      
      if (savedView) {
        setCurrentView(savedView as ViewType);
      }
      if (savedPatient) {
        setActivePatient(JSON.parse(savedPatient));
      }
    } catch (e) {
      console.error("Failed to load session state", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('app_currentView', currentView);
  }, [currentView]);

  useEffect(() => {
    if (activePatient) {
      localStorage.setItem('app_activePatient', JSON.stringify(activePatient));
    }
  }, [activePatient]);

  const handleStartConsultClick = () => {
    setIsPatientModalOpen(true);
  };

  const handlePatientDetailsProceed = (details: PatientDetails) => {
    setActivePatient(details);
    setIsPatientModalOpen(false);
    setCurrentView('consultation');
  };

  const handleNavigation = (view: ViewType) => {
    if (view === 'consultation') {
        if (activePatient) {
            // If we have an active session, just go there
            setCurrentView('consultation');
        } else {
            // Otherwise start new
            handleStartConsultClick();
        }
    } else {
        setCurrentView(view);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onStartRecording={handleStartConsultClick} />;
      case 'consultation':
        return <ConsultationView patientDetails={activePatient} />;
      case 'notes':
        return <NotesView />;
      case 'templates':
        return <TemplatesView />;
      case 'support':
        return <SupportView />;
      case 'custom-note':
        return <CustomNoteView />;
      default:
        return <Dashboard onStartRecording={handleStartConsultClick} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigation} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        {renderView()}
      </div>

      <PatientDetailsModal 
        isOpen={isPatientModalOpen}
        onClose={() => setIsPatientModalOpen(false)}
        onProceed={handlePatientDetailsProceed}
      />
    </div>
  );
}

export default App;