import React from 'react';
import { TeamMember } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  team: TeamMember[];
  setTeam: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

export function TeamStructure({ team, setTeam }: Props) {
  const updateMember = (id: string, name: string) => {
    setTeam(team.map(m => m.id === id ? { ...m, name } : m));
  };

  const getMember = (id: string) => team.find(m => m.id === id)?.name || '';

  return (
    <div className="mt-12 page-break">
      <h2 className="text-xl font-bold text-center uppercase mb-12">Struktur Tim HACCP<br/>SPPG Muna Barat Sawerigadi Ondoke</h2>
      
      <div className="flex flex-col items-center">
        {/* Leader */}
        <div className="flex flex-col items-center">
          <div className="bg-yellow-100 border-2 border-yellow-500 rounded px-8 py-2 font-bold mb-4">
            KETUA HACCP
          </div>
          <div className="border border-blue-400 rounded px-6 py-2 mb-8 min-w-[250px]">
            <AutoResizingTextarea
              value={getMember('leader')}
              onChange={(e) => updateMember('leader', e.target.value)}
              className="text-center font-bold"
              placeholder="Nama Ketua"
            />
          </div>
          
          {/* Connector Line */}
          <div className="w-px h-8 bg-blue-400"></div>
          <div className="w-full max-w-4xl h-px bg-blue-400"></div>
          
          {/* Members */}
          <div className="flex w-full max-w-5xl justify-between mt-8 gap-4 flex-wrap">
            {['produksi', 'quality', 'gizi', 'logistik', 'distribusi', 'k3'].map((role) => (
              <div key={role} className="flex flex-col items-center flex-1">
                <div className="w-px h-8 bg-blue-400 -mt-8 mb-0"></div>
                <div className="bg-slate-300 border border-slate-500 rounded px-4 py-2 font-bold w-full text-center text-sm mb-4">
                  {role.toUpperCase()}
                </div>
                <div className="border border-blue-400 rounded px-2 py-2 w-full">
                  <AutoResizingTextarea
                    value={getMember(role)}
                    onChange={(e) => updateMember(role, e.target.value)}
                    className="text-center text-sm"
                    placeholder={`Nama ${role}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
