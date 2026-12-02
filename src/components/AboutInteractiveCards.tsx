"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, HardHat, Ruler, Briefcase, User } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function PartnerLogo({
  partner,
}: {
  partner: { name: string; src: string };
}) {
  const [hasError, setHasError] = useState(false);
  return (
    <div className="group flex justify-center items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100 h-28 relative transition-all hover:shadow-md hover:scale-105">
      {!hasError ? (
        <Image
          src={partner.src}
          alt={partner.name}
          fill
          sizes="(max-width: 768px) 50vw, 20vw"
          className="object-contain p-4 transition-all grayscale group-hover:grayscale-0"
          onError={() => setHasError(true)}
        />
      ) : (
        <span className="text-slate-400 font-bold text-[10px] uppercase italic text-center">
          {partner.name}
        </span>
      )}
    </div>
  );
}

export interface TeamMember {
  name: string;
  phone: string;
  roleTitle: string;
  role: "technical" | "design" | "admin";
  src: string;
}

export function TeamMemberCard({ member }: { member: TeamMember }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex flex-col items-center group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
      <div className="relative w-40 aspect-square rounded-full mb-5 transition-all group-hover:scale-105">
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-100 shadow-lg bg-slate-100 z-0 group-hover:border-amber-500 transition-colors">
          {!hasError ? (
            <Image
              src={member.src}
              alt={`${member.name} - ${member.roleTitle}`}
              fill
              sizes="160px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-400">
              <User size={48} />
            </div>
          )}
        </div>

        <div className="absolute bottom-1 right-1 w-9 h-9 bg-slate-950 text-amber-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white z-10 transition-transform group-hover:rotate-12">
          {member.role === "technical" && <HardHat size={18} />}
          {member.role === "design" && <Ruler size={18} />}
          {member.role === "admin" && <Briefcase size={18} />}
        </div>
      </div>

      <h3 className="text-lg font-black text-slate-900 mb-1 uppercase tracking-tight text-center">
        {member.name}
      </h3>
      <p className="text-amber-600 font-black text-[10px] uppercase tracking-widest mb-4 text-center">
        {member.roleTitle}
      </p>

      <div className="flex items-center gap-2 mt-auto w-full justify-center">
        <a
          href={`tel:${member.phone.replace(/\s+/g, "")}`}
          className="inline-flex gap-1.5 items-center text-slate-700 font-bold text-xs hover:text-amber-600 transition-colors border border-slate-200 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-white"
          aria-label={`Chiama ${member.name}`}
        >
          <Phone size={12} className="text-amber-500" />
          <span>{member.phone}</span>
        </a>

        <a
          href={`https://wa.me/39${member.phone.replace(/\s+/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-500 hover:text-white transition-colors"
          aria-label={`Scrivi a ${member.name} su WhatsApp`}
        >
          <WhatsAppIcon className="h-4 w-4 fill-current" />
        </a>
      </div>
    </div>
  );
}
