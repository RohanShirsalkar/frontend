import { useState } from 'react';
import { PageContainer } from '../components/PageContainer';
import { MasterTabs } from '../components/masters/MasterTabs';
import { CategoriesMaster } from '../components/masters/CategoriesMaster';
import { MenuItemsMaster } from '../components/masters/MenuItemsMaster';
import { FloorsMaster } from '../components/masters/FloorsMaster';
import { UsersMaster } from '../components/masters/UsersMaster';

const MASTER_TABS = ['Categories', 'Menu Items', 'Floors', 'Users'];

export const MastersPage = () => {
  const [activeTab, setActiveTab] = useState(MASTER_TABS[0]);

  return (
    <PageContainer 
      title="Master Management" 
    >
      <div className="mb-6">
        <p className="text-gray-500 mb-6">Manage system configuration, menus, and users.</p>
        <MasterTabs 
          tabs={MASTER_TABS} 
          activeTab={activeTab} 
          onSelect={setActiveTab} 
        />
      </div>

      <div className="mt-6">
        {activeTab === 'Categories' && <CategoriesMaster />}
        {activeTab === 'Menu Items' && <MenuItemsMaster />}
        {activeTab === 'Floors' && <FloorsMaster />}
        {activeTab === 'Users' && <UsersMaster />}
      </div>
    </PageContainer>
  );
};