import type {ReactNode} from 'react';
import type {State} from './model';
import {dayState,dayMoments} from './engine';
import {addDays} from './dates';
import {hourNow} from './shiro';

// Original illustrations generated for Project Reboot (no third-party characters). Files live in /public/art.
export type Scene='morning'|'evening'|'night'|'journey'|'board'|'review';
export const sceneForHour=(h=new Date().getHours()):Scene=>h>=5&&h<16?'morning':h>=16&&h<20?'evening':'night';

export function SceneHero({scene,children,className=''}:{scene:Scene;children:ReactNode;className?:string}){
 return <div className={`page-heading scene-hero scene-${scene} ${className}`} style={{['--scene' as string]:`url(/art/scene-${scene}.webp)`}}>{children}</div>;
}

export type Mood='wave'|'cheer'|'comfort'|'write'|'rest';
const HARD=new Set(['Doubt','Burnout','Setback','Rejection','Sick','Lonely','Anxious']);

// Sayo, the companion (Bao, Dec 1 2026: "can add sayo to reboot too"), reads the day and picks a mood. Only real records decide it.
// Her art is the approved set from the Figma contest build (public/art/sayo), placed as-is.
const SAYO_MOOD:Record<Mood,string>={wave:'wave',cheer:'cheer',comfort:'letgo',write:'note',rest:'wind-down'};
export function companionFor(state:State,now:string):{mood:Mood;line:string}{
 const name=state.settings.name?.trim(),daily=state.goals.filter(g=>g.status==='active'&&g.type==='daily'),kept=daily.filter(g=>dayState(g,state.logs,now)==='success').length;
 const recent=state.journey.filter(m=>m.date>=addDays(now,-2)&&m.date<=now).sort((a,b)=>b.date.localeCompare(a.date))[0];
 const hard=recent&&(recent.delta<0||dayMoments(recent).some(x=>x.tag&&HARD.has(x.tag)));
 const hour=hourNow(),wroteToday=state.journals.some(j=>j.date===now&&j.kind==='daily'&&j.text.trim());
 // Night (Dec 18 upgrade): one voice on Home and Today. Close the day if it's open, otherwise rest.
 // After midnight the day has already turned: the evening check-in is gone and Today opens the morning plan, so
 // Sayo only sends you to rest (never to a check-in the page no longer offers).
 if(hour<5)return {mood:'rest',line:'It’s late. Sleep now; I’ll have the morning ready.'};
 if(hour>=21)return (state.rituals??[]).find(r=>r.date===now)?.evening?{mood:'rest',line:'Rest well. I’ll keep today safe until morning.'}:{mood:'rest',line:'Two minutes to close the day, then rest. I’ll keep it safe.'};
 if(daily.length&&kept===daily.length)return {mood:'cheer',line:`Every promise kept today${name?`, ${name}`:''}! I’ll carry this one to the archive myself.`};
 if(hard)return {mood:'comfort',line:'Hard days are part of the road too. One small promise today is plenty.'};
 if(hour>=19&&!wroteToday)return {mood:'write',line:'Before bed, a few lines in the journal? I’ll keep them safe for future you.'};
 const left=daily.length-kept;
 return {mood:'wave',line:left?`${hour<12?'Good morning':'Welcome back'}${name?`, ${name}`:''}! ${left} ${left===1?'promise is':'promises are'} waiting for you today.`:'Today is a fresh page. Pick one promise to keep.'};
}

// `bubble` replaces the spoken line with richer content, such as your identity sentence on Today.
export function Companion({mood,line,compact=false,bubble}:{mood:Mood;line:string;compact?:boolean;bubble?:ReactNode}){
 return <figure className={`companion mood-${mood} ${compact?'compact':''}`}>{bubble?<div className="speech feature">{bubble}</div>:<blockquote className="speech">{line}<cite>Sayo</cite></blockquote>}<img src={`/art/sayo/sayo-${SAYO_MOOD[mood]}.webp`} alt="" loading="lazy"/></figure>;
}

// Sayo's small reactions for everyday moments (these used to be the chibi Bao).
export type ChibiPose='avatar'|'check'|'bingo'|'sleep'|'think'|'tea';
const SAYO_POSE:Record<ChibiPose,string>={avatar:'hello',check:'logged',bingo:'wins',sleep:'sleepy',think:'thinking',tea:'waiting'};
export const sayoPose=(pose:ChibiPose)=>`/art/sayo/sayo-${SAYO_POSE[pose]}.webp`;
export function Chibi({pose,className=''}:{pose:ChibiPose;className?:string}){
 return <img className={`chibi chibi-${pose} ${className}`} src={sayoPose(pose)} alt=""/>;
}
