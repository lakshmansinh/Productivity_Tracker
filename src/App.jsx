import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { MobileNav } from './components/MobileNav'
import { Layout } from './components/Layout'
import { useTracker } from './hooks/useTracker'
import { Dashboard } from './components/features/Dashboard'
import { WorkTracker } from './components/features/WorkTracker'
import { GenericActivityTracker } from './components/features/GenericActivityTracker'
import './styles/global.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const {
    dayData,
    allData,
    categories,
    addEntry,
    updateWork,
    deleteEntry,
    date,
    setDate,
    addCategory,
    deleteCategory,
    updateCategory,
    reorderCategories
  } = useTracker();

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return <Dashboard data={dayData} allData={allData} categories={categories} />;
    }

    const currentCategory = categories.find(c => c.id === activeTab);
    if (!currentCategory) return <Dashboard data={dayData} allData={allData} categories={categories} />;

    // Use specific WorkTracker for work type, OR Generic for everything else
    if (currentCategory.type === 'work') {
      return <WorkTracker data={dayData[currentCategory.id] || {}} onUpdate={updateWork} />;
    }

    return (
      <GenericActivityTracker
        category={currentCategory}
        data={dayData[currentCategory.id]}
        onAdd={(entry) => addEntry(currentCategory.id, entry)}
        onDelete={(id) => deleteEntry(currentCategory.id, id)}
      />
    );
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        categories={categories}
        onAddCategory={addCategory}
        onDeleteCategory={deleteCategory}
        onUpdateCategory={updateCategory}
        onReorderCategory={reorderCategories}
      />
      <Layout activeTab={activeTab} date={date} setDate={setDate} categories={categories}>
        {renderContent()}
      </Layout>
      <MobileNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        categories={categories}
      />
    </div>
  )
}

export default App
