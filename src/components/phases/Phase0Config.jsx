import React, { useState } from 'react';
import { InputField, TabButton, ProfileBadge, PhaseHeader } from '../ui';

export function Phase0Config({ profile, updateProfile, profiles, setActiveProfileId, addProfile, deleteProfile }) {
  const [configTab, setConfigTab] = useState('identity');

  return (
    <div className="space-y-6">
      <PhaseHeader
        number={0}
        title="Configuração"
        description="Configure seus perfis e credenciais"
        icon="⚙️"
        completedCount={profile.name && profile.email && profile.githubUsername ? 1 : 0}
        totalCount={1}
      />

      {/* Perfis */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <h3 className="font-semibold mb-3">👤 Perfis</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {profiles.map(p => (
            <ProfileBadge
              key={p.id}
              profile={p}
              isActive={p.id === profile.id}
              onClick={() => setActiveProfileId(p.id)}
              onDelete={profiles.length > 1 ? () => deleteProfile(p.id) : null}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => addProfile('work')} className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
            + Work
          </button>
          <button onClick={() => addProfile('personal')} className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">
            + Personal
          </button>
        </div>
      </div>

      {/* Tabs de Configuração */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="flex flex-wrap border-b">
          {['identity', 'databases', 'aws', 'gcp', 'azure', '1password'].map(tab => (
            <TabButton key={tab} active={configTab === tab} onClick={() => setConfigTab(tab)}>
              {tab === 'identity' && '👤 Identidade'}
              {tab === 'databases' && '🗄️ Databases'}
              {tab === 'aws' && '☁️ AWS'}
              {tab === 'gcp' && '📷 GCP'}
              {tab === 'azure' && '🔶 Azure'}
              {tab === '1password' && '🔐 1Password'}
            </TabButton>
          ))}
        </div>
        
        <div className="p-4">
          {configTab === 'identity' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Nome" value={profile.name} onChange={v => updateProfile('name', v)} placeholder="Seu Nome" />
              <InputField label="Email" value={profile.email} onChange={v => updateProfile('email', v)} placeholder="email@example.com" type="email" />
              <InputField label="GitHub Username" value={profile.githubUsername} onChange={v => updateProfile('githubUsername', v)} placeholder="username" />
              <InputField label="Projects Path (Win)" value={profile.projectsPath} onChange={v => updateProfile('projectsPath', v)} placeholder="C:\Projects" />
              <InputField label="Projects Path (WSL)" value={profile.wslProjectsPath} onChange={v => updateProfile('wslProjectsPath', v)} placeholder="~/projects" />
            </div>
          )}
          
          {configTab === 'databases' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="PostgreSQL User" value={profile.postgresUser} onChange={v => updateProfile('postgresUser', v)} />
              <InputField label="PostgreSQL Port" value={profile.postgresPort} onChange={v => updateProfile('postgresPort', v)} />
              <InputField label="Neo4j Port" value={profile.neo4jPort} onChange={v => updateProfile('neo4jPort', v)} />
              <InputField label="Redis Port" value={profile.redisPort} onChange={v => updateProfile('redisPort', v)} />
            </div>
          )}
          
          {configTab === 'aws' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="AWS Profile" value={profile.awsProfile} onChange={v => updateProfile('awsProfile', v)} />
              <InputField label="AWS Region" value={profile.awsRegion} onChange={v => updateProfile('awsRegion', v)} />
              <InputField label="AWS Account ID" value={profile.awsAccountId} onChange={v => updateProfile('awsAccountId', v)} />
              <InputField label="AWS SSO URL" value={profile.awsSsoUrl} onChange={v => updateProfile('awsSsoUrl', v)} />
            </div>
          )}
          
          {configTab === 'gcp' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="GCP Project ID" value={profile.gcpProjectId} onChange={v => updateProfile('gcpProjectId', v)} />
              <InputField label="GCP Region" value={profile.gcpRegion} onChange={v => updateProfile('gcpRegion', v)} />
              <InputField label="GCP Zone" value={profile.gcpZone} onChange={v => updateProfile('gcpZone', v)} />
              <InputField label="Config Name" value={profile.gcpConfigName} onChange={v => updateProfile('gcpConfigName', v)} />
            </div>
          )}
          
          {configTab === 'azure' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Subscription ID" value={profile.azureSubscriptionId} onChange={v => updateProfile('azureSubscriptionId', v)} />
              <InputField label="Tenant ID" value={profile.azureTenantId} onChange={v => updateProfile('azureTenantId', v)} />
              <InputField label="Region" value={profile.azureRegion} onChange={v => updateProfile('azureRegion', v)} />
            </div>
          )}
          
          {configTab === '1password' && (
            <div className="grid md:grid-cols-2 gap-4">
              <InputField label="Vault Name" value={profile.opVault} onChange={v => updateProfile('opVault', v)} helper="Nome do vault para referências op://" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
