import React, { useState } from 'react';
import { ProjectData, ProjectStage, HotspotItem, BOQItem } from './types';
import { INITIAL_PROJECTS } from './data/mockData';
import { Header } from './components/Header';
import { ProjectProgressPipeline } from './components/ProjectProgressPipeline';
import { NewProjectModal } from './components/NewProjectModal';

// Views
import { OverviewView } from './components/views/OverviewView';
import { BriefIQView } from './components/views/BriefIQView';
import { SpaceIQView } from './components/views/SpaceIQView';
import { ConceptIQView } from './components/views/ConceptIQView';
import { DesignDNAView } from './components/views/DesignDNAView';
import { DesignCanvasView } from './components/views/DesignCanvasView';
import { ModelIQView } from './components/views/ModelIQView';
import { MaterialIQView } from './components/views/MaterialIQView';
import { BOQIQView } from './components/views/BOQIQView';
import { CostIQView } from './components/views/CostIQView';
import { ValueEngineeringView } from './components/views/ValueEngineeringView';
import { ProcurementIQView } from './components/views/ProcurementIQView';
import { ENegotiationView } from './components/views/ENegotiationView';
import { ClientApprovalView } from './components/views/ClientApprovalView';
import { ClientPresentationView } from './components/views/ClientPresentationView';
import { ExecutionIQView } from './components/views/ExecutionIQView';
import { LandingPageView } from './components/views/LandingPageView';

export default function App() {
  const [projects, setProjects] = useState<ProjectData[]>(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>('greenwood-residence');
  const [activeStage, setActiveStage] = useState<ProjectStage>('overview');
  const [mode, setMode] = useState<'workstation' | 'landing'>('workstation');
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  // Handler to update active project
  const updateActiveProject = (updater: (prevProj: ProjectData) => ProjectData) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) => (p.id === activeProjectId ? updater(p) : p))
    );
  };

  // Handler for creating new project
  const handleCreateProject = (data: {
    name: string;
    location: string;
    budget: number;
    pathway: 'ai' | 'floorplan' | 'sketch' | 'scratch';
    initialPrompt?: string;
  }) => {
    const newProj: ProjectData = {
      ...INITIAL_PROJECTS[0],
      id: `proj-${Date.now()}`,
      name: data.name,
      subtitle: `${data.pathway.toUpperCase()} Initiated Project`,
      location: data.location,
      budget: data.budget,
      currentEstimate: data.budget * 0.98,
      progressPct: 15,
      currentStage: 'brief',
      brief: {
        ...INITIAL_PROJECTS[0].brief,
        location: data.location,
        aiAnalysis: data.initialPrompt || 'New project initialized via ArQonZ Design IQ.',
        confirmed: false,
      },
    };

    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newProj.id);
    setActiveStage('brief');
    setMode('workstation');
  };

  // Add Hotspot Item to BOQ
  const handleAddHotspotToBOQ = (hotspot: HotspotItem) => {
    updateActiveProject((prev) => {
      // Check if item already exists in BOQ
      const exists = prev.boqItems.some((b) => b.item === hotspot.productName);
      if (exists) return prev;

      const newBOQItem: BOQItem = {
        id: `boq-${Date.now()}`,
        roomName: prev.activeRoom === 'master-bedroom' ? 'Master Bedroom' : 'Living Room',
        category: hotspot.category,
        item: hotspot.productName,
        specification: hotspot.spec,
        quantity: 1,
        unit: 'nos',
        unitRate: hotspot.price,
        amount: hotspot.price,
        supplier: hotspot.supplier,
        status: 'Specified',
      };

      // Update hotspot status
      const updatedRoomHotspots = (prev.hotspotsByRoom[prev.activeRoom] || []).map((hs) =>
        hs.id === hotspot.id ? { ...hs, boqStatus: 'Added to BOQ' as const } : hs
      );

      return {
        ...prev,
        currentEstimate: prev.currentEstimate + hotspot.price,
        boqItems: [newBOQItem, ...prev.boqItems],
        hotspotsByRoom: {
          ...prev.hotspotsByRoom,
          [prev.activeRoom]: updatedRoomHotspots,
        },
      };
    });
  };

  // Update single BOQ item
  const handleUpdateBOQItem = (updatedItem: BOQItem) => {
    updateActiveProject((prev) => ({
      ...prev,
      boqItems: prev.boqItems.map((b) => (b.id === updatedItem.id ? updatedItem : b)),
    }));
  };

  // Apply VE Item
  const handleApplyVEItem = (veItemId: string) => {
    updateActiveProject((prev) => {
      const veItem = prev.veItems.find((v) => v.id === veItemId);
      if (!veItem) return prev;

      const updatedVE = prev.veItems.map((v) =>
        v.id === veItemId ? { ...v, applied: true } : v
      );

      return {
        ...prev,
        currentEstimate: Math.max(0, prev.currentEstimate - veItem.potentialSavings),
        veItems: updatedVE,
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] text-slate-900 font-sans antialiased selection:bg-[#003D40] selection:text-white">
      
      {/* Global Header */}
      <Header
        projects={projects}
        activeProject={activeProject}
        onSelectProject={(id) => {
          setActiveProjectId(id);
          const p = projects.find((item) => item.id === id);
          if (p) setActiveStage(p.currentStage);
        }}
        onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
        mode={mode}
        onToggleMode={(newMode) => setMode(newMode)}
      />

      {/* 17-Stage Progress Pipeline in Workstation Mode */}
      {mode === 'workstation' && (
        <ProjectProgressPipeline
          project={activeProject}
          activeStage={activeStage}
          onSelectStage={(stage) => setActiveStage(stage)}
        />
      )}

      {/* Main Workspace Body */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        
        {mode === 'landing' ? (
          <LandingPageView
            onLaunchApp={() => {
              setMode('workstation');
              setActiveStage('overview');
            }}
          />
        ) : (
          <>
            {activeStage === 'overview' && (
              <OverviewView
                projects={projects}
                activeProject={activeProject}
                onSelectProject={(id) => setActiveProjectId(id)}
                onNavigateStage={(stage) => setActiveStage(stage)}
                onOpenNewProject={() => setIsNewProjectModalOpen(true)}
              />
            )}

            {activeStage === 'brief' && (
              <BriefIQView
                project={activeProject}
                onUpdateBrief={(updatedBrief) => {
                  updateActiveProject((prev) => ({ ...prev, brief: updatedBrief }));
                }}
                onConfirmBrief={() => {
                  updateActiveProject((prev) => ({
                    ...prev,
                    progressPct: 25,
                    currentStage: 'space',
                  }));
                  setActiveStage('space');
                }}
              />
            )}

            {activeStage === 'space' && (
              <SpaceIQView
                project={activeProject}
                onSelectSpace={(spaceId) => {
                  updateActiveProject((prev) => ({ ...prev, activeRoom: spaceId }));
                }}
                onProceedToConcept={() => setActiveStage('concept')}
              />
            )}

            {activeStage === 'concept' && (
              <ConceptIQView
                project={activeProject}
                onSelectConcept={(conceptId) => {
                  updateActiveProject((prev) => ({ ...prev, selectedConceptId: conceptId }));
                }}
                onProceedToDesignDNA={() => setActiveStage('dna')}
              />
            )}

            {activeStage === 'dna' && (
              <DesignDNAView
                project={activeProject}
                onProceedToCanvas={() => setActiveStage('design')}
              />
            )}

            {(activeStage === 'design' || activeStage === 'model') && (
              activeStage === 'model' ? (
                <ModelIQView
                  project={activeProject}
                  onNavigateStage={(stage) => setActiveStage(stage)}
                />
              ) : (
                <DesignCanvasView
                  project={activeProject}
                  onUpdateHotspot={(roomId, updatedHotspot) => {
                    updateActiveProject((prev) => {
                      const list = prev.hotspotsByRoom[roomId] || [];
                      const updatedList = list.map((h) =>
                        h.id === updatedHotspot.id ? updatedHotspot : h
                      );
                      return {
                        ...prev,
                        hotspotsByRoom: {
                          ...prev.hotspotsByRoom,
                          [roomId]: updatedList,
                        },
                      };
                    });
                  }}
                  onAddHotspotToBOQ={handleAddHotspotToBOQ}
                  onNavigateStage={(stage) => setActiveStage(stage)}
                />
              )
            )}

            {(activeStage === 'materials' || activeStage === 'products') && (
              <MaterialIQView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'boq' && (
              <BOQIQView
                project={activeProject}
                onUpdateBOQItem={handleUpdateBOQItem}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'cost' && (
              <CostIQView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 've' && (
              <ValueEngineeringView
                project={activeProject}
                onApplyVEItem={handleApplyVEItem}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'procurement' && (
              <ProcurementIQView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'negotiation' && (
              <ENegotiationView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'approval' && (
              <ClientApprovalView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'presentation' && (
              <ClientPresentationView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}

            {activeStage === 'execution' && (
              <ExecutionIQView
                project={activeProject}
                onNavigateStage={(stage) => setActiveStage(stage)}
              />
            )}
          </>
        )}

      </main>

      {/* New Project Modal */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreateProject={handleCreateProject}
      />

    </div>
  );
}
