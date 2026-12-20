import { PageHero } from '@/components/PageSections';
import { PERSONAL_STORY_URL, useRouter } from '@/components/Router';
const exhibits = [
 ['My Story Through Bowie','The consolidated personal memoir (private archive).','/journey'],
 ['Hidden in Plain Sight','The unexpected return and final creative years.','/bowie-years/hidden-in-plain-sight'],
 ['Where Are We Now?','A reflection on time and nostalgia.','/bowie-years/where-are-we-now'],
 ['Two Brothers, Two Perspectives','Shared memories; the second memoir awaits permission.','/bowie-years/presence-pressure-mortality'],
 ['The Bowie Ledger','Identity, interpretation and artistic influence.','/ledger'],
 ['The Personal Vault','A catalogue of memories and recordings; private originals are not hosted here.','/media'],
];
export function ExhibitionsPage(){const {navigate}=useRouter();return <div><PageHero kicker="Personal museum" title="The exhibitions" subtitle="Explore the archive and personal museum."/><div className="mx-auto max-w-5xl px-5 pb-24 grid sm:grid-cols-2 gap-4">{exhibits.map(([title,description,to])=><button key={title} onClick={()=>navigate(to)} className="glass-card rounded-2xl p-7 text-left hover:border-amber-500/50"><h2 className="display-title text-2xl text-stone-100">{title}</h2><p className="mt-3 text-stone-400">{description}</p></button>)}</div></div>}
export function JourneyPage() {
  return (
    <div>
      <PageHero kicker="Private personal archive" title="My Story Through Bowie" subtitle="One chronological memoir, with original writings and music." />
      <div className="mx-auto max-w-4xl px-5 pb-24">
        <a href={PERSONAL_STORY_URL} className="inline-flex rounded-full bg-amber-500 px-7 py-3.5 font-medium text-[#1a1206] hover:bg-amber-400">
          Open My Story Through Bowie
        </a>
        <p className="mt-4 text-stone-400">The personal memoir is private. Sign in with the authorised account to read it.</p>
      </div>
    </div>
  );
}
