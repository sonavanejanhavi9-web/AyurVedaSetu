/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { KnowledgeLibraryPage } from './pages/KnowledgeLibraryPage';
import { KnowledgeDetailPage } from './pages/KnowledgeDetailPage';
import { MedicinalPlantsPage } from './pages/MedicinalPlantsPage';
import { PlantDetailPage } from './pages/PlantDetailPage';
import { AssistantPage } from './pages/AssistantPage';
import { QuizPage } from './pages/QuizPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AboutPage } from './pages/AboutPage';
import { FeedbackModal } from './components/FeedbackModal';
import { VivaAcademicModal } from './components/VivaAcademicModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedEntryId, setSelectedEntryId] = useState<string>('ke-tridosha');
  const [selectedPlantId, setSelectedPlantId] = useState<string>('plant-1');
  const [librarySearchQuery, setLibrarySearchQuery] = useState<string>('');

  // Modals state
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackRecord, setFeedbackRecord] = useState<{ id?: string; title?: string }>({});
  const [isVivaModalOpen, setIsVivaModalOpen] = useState(false);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, selectedEntryId, selectedPlantId]);

  const handleNavigate = (tab: string, entryId?: string) => {
    if (tab === 'detail' && entryId) {
      setSelectedEntryId(entryId);
      setActiveTab('detail');
    } else if (tab === 'plantDetail' && entryId) {
      setSelectedPlantId(entryId);
      setActiveTab('plantDetail');
    } else {
      setActiveTab(tab);
    }
  };

  const handleHomeSearchSubmit = (query: string) => {
    setLibrarySearchQuery(query);
    setActiveTab('library');
  };

  const handleOpenFeedback = (recordId?: string, recordTitle?: string) => {
    setFeedbackRecord({ id: recordId, title: recordTitle });
    setIsFeedbackOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#2C2416]">
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onOpenVivaModal={() => setIsVivaModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSearchSubmit={handleHomeSearchSubmit}
          />
        )}

        {activeTab === 'library' && (
          <KnowledgeLibraryPage
            initialSearchQuery={librarySearchQuery}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'detail' && (
          <KnowledgeDetailPage
            entryId={selectedEntryId}
            onNavigate={handleNavigate}
            onOpenFeedback={(id, title) => handleOpenFeedback(id, title)}
          />
        )}

        {activeTab === 'plants' && (
          <MedicinalPlantsPage
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'plantDetail' && (
          <PlantDetailPage
            plantId={selectedPlantId}
            onNavigate={handleNavigate}
            onOpenFeedback={(id, title) => handleOpenFeedback(id, title)}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantPage
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizPage
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsPage
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage
            onOpenFeedback={() => handleOpenFeedback()}
            onOpenVivaModal={() => setIsVivaModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenFeedback={() => handleOpenFeedback()}
        onOpenVivaModal={() => setIsVivaModalOpen(true)}
      />

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        recordId={feedbackRecord.id}
        recordTitle={feedbackRecord.title}
      />

      {/* Project Viva & Academic Case Study Pack Modal */}
      <VivaAcademicModal
        isOpen={isVivaModalOpen}
        onClose={() => setIsVivaModalOpen(false)}
      />

    </div>
  );
}
