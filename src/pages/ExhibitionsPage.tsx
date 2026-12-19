import { PageHero } from '@/components/PageSections';
import { useRouter } from '@/components/Router';
import { recollections } from '@/data/brothers';
const exhibits = [
 ['The Bowie Years','Discovery, obsession, absence and rediscovery.','/life'],
 ['Hidden in Plain Sight','The unexpected return and final creative years.','/bowie-years/hidden-in-plain-sight'],
 ['Where Are We Now?','A reflection on time and nostalgia.','/bowie-years/where-are-we-now'],
 ['Two Brothers, Two Perspectives','Shared memories; the second memoir awaits permission.','/bowie-years/presence-pressure-mortality'],
 ['The Bowie Ledger','Identity, interpretation and artistic influence.','/ledger'],
 ['The Personal Vault','A catalogue of memories and recordings; private originals are not hosted here.','/media'],
 ['I Was There','Manchester 1990, Tin Machine 1991, Birmingham 1996.','/journey'],
];
export function ExhibitionsPage(){const {navigate}=useRouter();return <div><PageHero kicker="Personal museum" title="The exhibitions" subtitle="Seven routes through the personal archive."/><div className="mx-auto max-w-5xl px-5 pb-24 grid sm:grid-cols-2 gap-4">{exhibits.map(([title,description,to])=><button key={title} onClick={()=>navigate(to)} className="glass-card rounded-2xl p-7 text-left hover:border-amber-500/50"><h2 className="display-title text-2xl text-stone-100">{title}</h2><p className="mt-3 text-stone-400">{description}</p></button>)}</div></div>}
export function JourneyPage(){const {navigate}=useRouter();return <div><PageHero kicker="Personal recollections · editorial summaries" title="My Bowie Journey" subtitle="From discovery in 1985 to the personal archive in 2026."/><div className="mx-auto max-w-4xl px-5 pb-24 space-y-5"><button className="text-amber-400 underline" onClick={()=>navigate('/exhibitions')}>Explore all seven exhibitions</button>{Object.entries(recollections).map(([year,entry])=><section key={year} className="glass-card rounded-2xl p-6"><button onClick={()=>navigate('/life/'+year)} className="text-amber-400 font-mono">{year}</button>{entry.elder?.map((text,i)=><p key={i} className="mt-2 text-stone-300 leading-relaxed">{text}</p>)}</section>)}</div></div>}
