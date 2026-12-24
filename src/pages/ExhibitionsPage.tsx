import { PageHero } from '@/components/PageSections';
import { PERSONAL_STORY_URL, useRouter } from '@/components/Router';
const exhibits = [
 ['My Story Through Bowie','The consolidated chronological autobiography, 1981–2026.','/journey'],
 ['Hidden in Plain Sight','The unexpected return and final creative years.','/bowie-years/hidden-in-plain-sight'],
 ['Where Are We Now?','A reflection on time and nostalgia.','/bowie-years/where-are-we-now'],
 ['Two Brothers, Two Perspectives','Shared memories; the second memoir awaits permission.','/bowie-years/presence-pressure-mortality'],
 ['The Bowie Ledger','Identity, interpretation and artistic influence.','/ledger'],
 ['My Writings','The longer articles with their original writing dates.','/writings'],
 ['The Personal Vault','A catalogue of memories and recordings; private originals are not hosted here.','/media'],
];
export function ExhibitionsPage(){const {navigate}=useRouter();return <div><PageHero kicker="Personal museum" title="The exhibitions" subtitle="Explore the archive and personal museum."/><div className="mx-auto max-w-5xl px-5 pb-24 grid sm:grid-cols-2 gap-4">{exhibits.map(([title,description,to])=><button key={title} onClick={()=>navigate(to)} className="glass-card rounded-2xl p-7 text-left hover:border-amber-500/50"><h2 className="display-title text-2xl text-stone-100">{title}</h2><p className="mt-3 text-stone-400">{description}</p></button>)}</div></div>}
