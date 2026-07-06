import React, { useState } from 'react';
import { Section } from "./Section";
import { TeamMember } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  team: TeamMember[];
  setTeam: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}

export function TeamStructure({ team, setTeam }: Props) {
  const [title, setTitle] = useState('STRUKTUR TIM HACCP SPPG MUNA BARAT SAWERIGADI ONDOKE');
  const [subtitle, setSubtitle] = useState('');

  const updateMember = (id: string, name: string) => {
    setTeam(team.map(m => m.id === id ? { ...m, name } : m));
  };
  const updateRole = (id: string, role: string) => {
    setTeam(team.map(m => m.id === id ? { ...m, role } : m));
  };

  const leader = team.find(m => m.id === 'leader');
  const members = team.filter(m => m.id !== 'leader');

  return (
    <Section>
      <div className="text-center mb-12 toc-anchor" data-toc-title={title || "STRUKTUR TIM HACCP"}>
        <AutoResizingTextarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-xl font-bold uppercase w-full text-center outline-none border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none"
        />
        <AutoResizingTextarea
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="text-xl font-bold uppercase w-full text-center outline-none border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none"
        />
      </div>
      
      <div className="flex flex-col items-center">
        {leader && (
          <div className="flex flex-col items-center">
            <div className="bg-[#ffcc66] border border-yellow-600 shadow-sm rounded px-6 py-2 mb-0 min-w-[200px]">
              <AutoResizingTextarea
                value={leader.role}
                onChange={(e) => updateRole(leader.id, e.target.value)}
                className="font-bold w-full text-center outline-none bg-transparent"
                placeholder="Role"
              />
            </div>
            {/* vertical line */}
            <div className="w-px h-6 bg-[#3b82f6]"></div>
            <div className="border border-[#3b82f6] rounded px-6 py-2 mb-0 min-w-[250px] bg-white">
              <AutoResizingTextarea
                value={leader.name}
                onChange={(e) => updateMember(leader.id, e.target.value)}
                className="text-center font-bold w-full outline-none resize-none bg-transparent"
                placeholder="Nama Ketua"
              />
            </div>
            {/* Vertical Connector Line from Leader to members */}
            <div className="w-px h-8 bg-[#3b82f6]"></div>
          </div>
        )}

        <div className="relative w-full">
          {/* Horizontal Connector Line for Members */}
          <div className="absolute top-0 left-[calc(100%/12)] right-[calc(100%/12)] h-px bg-[#3b82f6]"></div>
          
          <div className="flex w-full justify-between items-start pt-0 gap-2">
            {members.map((member) => (
              <div key={member.id} className="flex flex-col items-center flex-1 relative">
                {/* Vertical line down to the member */}
                <div className="w-px h-6 bg-[#3b82f6]"></div>
                <div className="bg-[#8ca8bc] border border-gray-500 rounded px-2 py-2 w-full text-center text-xs sm:text-sm mb-2 h-[40px] flex items-center justify-center shadow-sm">
                   <AutoResizingTextarea
                     value={member.role}
                     onChange={(e) => updateRole(member.id, e.target.value)}
                     className="font-bold w-full text-center outline-none bg-transparent uppercase text-gray-900"
                     placeholder="Role"
                   />
                </div>
                <div className="border border-[#3b82f6] rounded px-1 py-1 w-full bg-white shadow-sm min-h-[40px] flex items-center">
                  <AutoResizingTextarea
                    value={member.name}
                    onChange={(e) => updateMember(member.id, e.target.value)}
                    className="text-center text-xs sm:text-sm w-full outline-none resize-none bg-transparent"
                    placeholder={`Nama`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
