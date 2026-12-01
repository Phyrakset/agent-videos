import React from 'react';
import {Img,interpolate,spring,staticFile} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {Slide,HANDS_ON_PCT,THEORY_PCT,TOTAL_WEEKS,TOTAL_SESSIONS,POSTER_HOURS,START_DATE} from './config';

// All course facts, session counts, and learning outcomes match the user's supplied poster and E. COURSE OUTLINE.
export const prog=(f:number,a=0,b=30)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const pop=(f:number,a:number)=>spring({frame:Math.max(0,f-a),fps:30,config:{damping:13}});

export const HookCards:React.FC<{frame:number}>=({frame})=>{
  const items=[
    ['គេហទំព័រផ្ទាល់ខ្លួន / អាជីវកម្ម','Personal & Business Sites',C.teal],
    ['ជំនួយដោយ AI ពីដំបូង','AI-Guided Workflow',C.sky],
    ['មិនបាច់ចេះ Code មុន','Zero Coding Required',C.amber],
  ] as const;
  return <div style={{display:'flex',gap:14}}>
    {items.map(([kh,en,col],i)=>{
      const s=pop(frame,6+i*8);
      return <div key={en} style={{flex:1,padding:'14px 12px',borderRadius:20,border:`2px solid ${col}`,background:col+'16',textAlign:'center',transform:`scale(${.85+.15*s})`,opacity:s}}>
        <div style={{fontFamily:KHMER,fontWeight:700,fontSize:22,lineHeight:1.6,color:col}}>{kh}</div>
        <div style={{fontSize:17,fontWeight:800,color:C.text,marginTop:4}}>{en}</div>
      </div>;
    })}
  </div>;
};

export const EnrollSimulator:React.FC<{frame:number}>=({frame})=>{
  const typed='AI'.slice(0,Math.floor(prog(frame,10,28)*2));
  const clicked=frame>=34;
  const confirmed=frame>=44;
  return <div style={{padding:'18px 22px',borderRadius:24,border:`2.5px solid ${confirmed?C.teal:C.amber}`,background:'#071a38ee',boxShadow:`0 0 32px ${(confirmed?C.teal:C.amber)}33`}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
      <span style={{fontSize:18,fontWeight:800,color:C.amber,letterSpacing:1.5}}>INTERACTIVE ENROLLMENT · DATA INSIGHT CAMBODIA</span>
      <span style={{fontSize:17,fontWeight:800,color:C.teal}}>Starts {START_DATE}</span>
    </div>
    <div style={{display:'flex',gap:14,alignItems:'center'}}>
      <div style={{flex:1,padding:'12px 18px',borderRadius:16,border:'2px solid #ffffff30',background:'#030d23',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <span style={{fontFamily:KHMER,fontSize:22,color:C.dim}}>Comment ខាងក្រោម៖</span>
        <span style={{fontSize:28,fontWeight:800,color:C.amber,letterSpacing:2}}>{typed || '...'}<span style={{opacity:frame%20<10?1:0}}>|</span></span>
      </div>
      <div style={{padding:'14px 24px',borderRadius:16,background:clicked?C.teal:C.amber,color:'#041226',fontSize:22,fontWeight:800,transform:`scale(${clicked?.95:1+.03*Math.sin(frame/6)})`}}>
        {confirmed?'✓ Seat Info Sent!':'Join Class →'}
      </div>
    </div>
  </div>;
};

export const TeachingVisual:React.FC<{slide:Slide;frame:number;frames:number;cueIndex:number;cueStartFrame:number}>=({slide,frame,frames,cueIndex,cueStartFrame})=>{
  if(slide.kind==='posterIntro'){
    const stages=[
      ['១. រៀបចំផែនការ','Plan & Brief','LO1–LO2',C.teal],
      ['២. មាតិកា & AI','Brand & AI Assets','LO3–LO6',C.sky],
      ['៣. បង្កើតគេហទំព័រ','HTML/CSS & JS','LO7–LO12',C.violet],
      ['៤. ដាក់ឱ្យដំណើរការ','QA & Live URL','LO13–LO16',C.amber],
    ] as const;
    const activeStage=Math.min(3,Math.floor(frame/Math.max(1,frames*.85)*4));
    return <div style={{height:'100%',display:'flex',gap:20,alignItems:'center'}}>
      <div style={{width:365,height:'100%',borderRadius:20,overflow:'hidden',border:`2.5px solid ${C.teal}`,background:'#ffffff',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:`0 0 28px ${C.teal}33`}}>
        <Img src={staticFile('images/website-dev-ai-poster.jpg')} style={{width:'100%',height:'100%',objectFit:'contain'}}/>
      </div>
      <div style={{flex:1,height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <div style={{fontSize:18,fontWeight:800,color:C.amber,letterSpacing:1.5}}>ROADMAP · FROM IDEA TO PUBLISHED WEBSITE</div>
        {stages.map(([kh,en,lo,col],i)=>{
          const s=pop(frame,4+i*9);
          const on=i<=activeStage;
          return <div key={en} style={{padding:'11px 16px',borderRadius:16,border:`2px solid ${on?col:'#ffffff22'}`,background:on?col+'18':'#ffffff06',display:'flex',alignItems:'center',justifyContent:'space-between',transform:`scale(${.9+.1*s})`,opacity:s}}>
            <div>
              <div style={{fontFamily:KHMER,fontWeight:700,fontSize:23,lineHeight:1.55,color:on?col:C.text}}>{kh}</div>
              <div style={{fontSize:18,fontWeight:800,color:C.dim}}>{en}</div>
            </div>
            <div style={{padding:'6px 12px',borderRadius:10,background:col+'28',border:`1.5px solid ${col}`,fontSize:17,fontWeight:800,color:col}}>{lo}</div>
          </div>;
        })}
      </div>
    </div>;
  }

  if(slide.kind==='handsOnAI'){
    const barP=prog(frame,6,42);
    const items=[
      ['LO1–LO2','ស្រាវជ្រាវ ៣ គេហទំព័រ & គូស Wireframe','Research 3 sites, sitemap & wireframe',C.teal],
      ['LO3–LO4','បង្កើត Brand Guide & សរសេរអត្ថបទ','Brand colors, fonts & verified page copy',C.sky],
      ['LO5–LO6','បង្កើតរូបភាពដោយ AI & រៀបចំទ្រព្យសម្បត្តិ','AI image prompts, logo, hero & alt text',C.amber],
    ] as const;
    return <div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div style={{padding:'14px 18px',borderRadius:20,border:`2px solid ${C.amber}`,background:'#fbbf2414'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <span style={{fontFamily:KHMER,fontWeight:700,fontSize:25,lineHeight:1.5,color:C.amber}}>ការអនុវត្តផ្ទាល់ ៨០% · {HANDS_ON_PCT}% HANDS-ON PRACTICE</span>
          <span style={{fontSize:22,fontWeight:800,color:C.text}}>{HANDS_ON_PCT}% Practice / {THEORY_PCT}% Guided</span>
        </div>
        <div style={{height:22,borderRadius:12,background:'#ffffff18',display:'flex',overflow:'hidden'}}>
          <div style={{width:`${HANDS_ON_PCT*barP}%`,background:`linear-gradient(90deg,${C.teal},${C.amber})`,height:'100%'}}/>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:12,marginTop:10}}>
        {items.map(([lo,kh,en,col],i)=>{
          const s=pop(frame,14+i*10);
          return <div key={lo} style={{padding:'12px 18px',borderRadius:18,border:`2px solid ${col}88`,background:col+'14',display:'flex',alignItems:'center',justifyContent:'space-between',transform:`scale(${.9+.1*s})`,opacity:s}}>
            <div>
              <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.55,color:col}}>{kh}</div>
              <div style={{fontSize:18,fontWeight:800,color:C.dim}}>{en}</div>
            </div>
            <div style={{padding:'8px 14px',borderRadius:12,border:`2px solid ${col}`,fontSize:19,fontWeight:800,color:col}}>{lo}</div>
          </div>;
        })}
      </div>
    </div>;
  }

  if(slide.kind==='responsiveBuild'){
    const mobilePhase=frame>frames*.5;
    const codeP=prog(frame,8,40);
    return <div style={{height:'100%',display:'flex',gap:18}}>
      <div style={{flex:1.05,padding:'16px 18px',borderRadius:22,border:`2px solid ${C.teal}`,background:'#06152fcc',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:17,fontWeight:800,color:C.teal,letterSpacing:1.5}}>HTML • CSS • JAVASCRIPT</span>
          <span style={{fontSize:16,fontWeight:800,color:C.amber}}>LO7–LO8</span>
        </div>
        <div style={{fontFamily:'monospace',fontSize:19,lineHeight:1.55,color:C.text,background:'#030b1a',padding:'14px',borderRadius:14,border:'1px solid #ffffff20'}}>
          <div style={{color:C.sky,opacity:prog(frame,4,14)}}>{'<header class="site-nav">'}</div>
          <div style={{paddingLeft:18,color:C.teal,opacity:prog(frame,10,20)}}>{'<h1>Create with AI</h1>'}</div>
          <div style={{paddingLeft:18,color:C.amber,opacity:prog(frame,16,26)}}>{'<nav>Home · Projects · Contact</nav>'}</div>
          <div style={{color:C.sky,opacity:prog(frame,20,30)}}>{'</header>'}</div>
          <div style={{color:C.violet,marginTop:6,opacity:codeP}}>{'@media (max-width: 768px) { ... }'}</div>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 12px',borderRadius:12,background:'#2dd4bf18',border:`1.5px solid ${C.teal}66`}}>
          <span style={{fontSize:17,fontWeight:800,color:C.teal}}>✓ Saved Git Checkpoint</span>
          <span style={{fontSize:16,color:C.dim,fontWeight:700}}>Session 8</span>
        </div>
      </div>

      <div style={{flex:1.15,padding:'16px 18px',borderRadius:22,border:`2.5px solid ${mobilePhase?C.amber:C.sky}`,background:mobilePhase?'#fbbf2412':'#60a5fa12',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontFamily:KHMER,fontWeight:700,fontSize:23,lineHeight:1.5,color:mobilePhase?C.amber:C.sky}}>ប្រើបានគ្រប់ឧបករណ៍ · Responsive</span>
          <span style={{fontSize:16,fontWeight:800,padding:'4px 10px',borderRadius:8,background:mobilePhase?C.amber+'30':C.sky+'30',color:mobilePhase?C.amber:C.sky}}>{mobilePhase?'MOBILE VIEW':'DESKTOP VIEW'}</span>
        </div>
        <div style={{display:'flex',gap:14,alignItems:'center',justifyContent:'center',flex:1,margin:'8px 0'}}>
          <div style={{flex:1.3,height:210,borderRadius:14,border:`2.5px solid ${!mobilePhase?C.sky:'#ffffff30'}`,background:'#041022',padding:12,display:'flex',flexDirection:'column',justifyContent:'space-between',opacity:!mobilePhase?1:.65}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #ffffff20',paddingBottom:6}}>
              <div style={{display:'flex',gap:5}}><span style={{width:8,height:8,borderRadius:4,background:C.coral}}/><span style={{width:8,height:8,borderRadius:4,background:C.amber}}/><span style={{width:8,height:8,borderRadius:4,background:C.teal}}/></div>
              <div style={{fontSize:12,color:C.dim,fontWeight:800}}>Home · About · Projects</div>
            </div>
            <div style={{padding:'10px',borderRadius:10,background:'#60a5fa20',border:`1px solid ${C.sky}`}}>
              <div style={{fontSize:15,fontWeight:800,color:C.text}}>Hero Banner + CTA</div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:6}}>
              {[1,2,3].map(k=><div key={k} style={{height:44,borderRadius:8,background:'#ffffff14'}}/>)}
            </div>
          </div>

          <div style={{width:125,height:210,borderRadius:18,border:`2.5px solid ${mobilePhase?C.amber:'#ffffff35'}`,background:'#041022',padding:10,display:'flex',flexDirection:'column',justifyContent:'space-between',transform:`scale(${mobilePhase?1.05:.95})`,boxShadow:mobilePhase?`0 0 24px ${C.amber}33`:'none'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span style={{fontSize:12,fontWeight:800,color:C.amber}}>Mobile</span>
              <span style={{fontSize:16,fontWeight:800,color:C.teal}}>☰</span>
            </div>
            <div style={{height:52,borderRadius:8,background:'#fbbf2424',border:`1px solid ${C.amber}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:800}}>Hero Card</div>
            <div style={{height:36,borderRadius:8,background:'#ffffff14'}}/>
            <div style={{height:36,borderRadius:8,background:'#ffffff14'}}/>
          </div>
        </div>
        <div style={{fontSize:16,color:C.dim,textAlign:'center',fontWeight:700}}>Desktop & Mobile layouts verified</div>
      </div>
    </div>;
  }

  if(slide.kind==='interactiveQA'){
    const qaPhase=cueIndex>0||frame>frames*.5;
    const checks=[
      ['LO9','Mobile Menu (JS Events & Keyboard Focus)'],
      ['LO10','Search / Filter / Calculator (5+ Test Cases)'],
      ['LO13–14','Bug Log Audit & 2-Person Usability Test'],
      ['LO15–16','Live HTTPS URL Launch & Maintenance Guide'],
    ] as const;
    return <div style={{height:'100%',display:'flex',gap:16}}>
      <div style={{flex:1,padding:'16px 18px',borderRadius:22,border:`2.5px solid ${!qaPhase?C.teal:'#2dd4bf55'}`,background:!qaPhase?'#2dd4bf14':'#ffffff07',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <div>
          <div style={{fontSize:17,fontWeight:800,color:C.teal,letterSpacing:1.5}}>INTERACTIVE JS FEATURES · LO9–LO10</div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.55,marginTop:2}}>មុខងារអន្តរកម្មលើគេហទំព័រ</div>
        </div>
        <div style={{padding:'12px 14px',borderRadius:16,background:'#041024',border:'1.5px solid #ffffff25'}}>
          <div style={{fontSize:16,color:C.dim,fontWeight:800,marginBottom:8}}>LIVE FILTER & SEARCH SIMULATION</div>
          <div style={{display:'flex',gap:8,marginBottom:10}}>
            {['All','Web AI','Design'].map((tab,i)=><span key={tab} style={{padding:'6px 12px',borderRadius:10,fontSize:16,fontWeight:800,background:i===1?C.teal:'#ffffff12',color:i===1?'#041226':C.text}}>{tab}</span>)}
          </div>
          <div style={{padding:'8px 12px',borderRadius:10,background:'#ffffff0c',fontSize:17,fontWeight:700,color:C.amber}}>🔍 Search FAQ / Calculator · 5/5 Tests Passed ✓</div>
        </div>
        <div style={{fontSize:17,fontWeight:800,color:C.teal}}>✓ Working JS state + keyboard accessibility</div>
      </div>

      <div style={{flex:1.15,padding:'16px 18px',borderRadius:22,border:`2.5px solid ${qaPhase?C.amber:'#ffffff28'}`,background:qaPhase?'#fbbf2416':'#ffffff07',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <div>
          <div style={{fontSize:17,fontWeight:800,color:C.amber,letterSpacing:1.5}}>QA AUDIT & LIVE LAUNCH · LO13–LO16</div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.55,marginTop:2}}>ត្រួតពិនិត្យគុណភាព និងដាក់ឱ្យដំណើរការ</div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {checks.map(([lo,label],i)=>{
            const s=pop(frame,8+i*8);
            return <div key={lo} style={{padding:'8px 12px',borderRadius:12,background:'#041024cc',border:`1.5px solid ${colors[i]}88`,display:'flex',alignItems:'center',gap:10,opacity:s}}>
              <span style={{fontSize:16,fontWeight:800,color:colors[i],minWidth:72}}>{lo}</span>
              <span style={{fontSize:16,fontWeight:700,color:C.text}}>{label}</span>
            </div>;
          })}
        </div>
        <div style={{padding:'8px 14px',borderRadius:12,background:'#2dd4bf22',border:`1.5px solid ${C.teal}`,textAlign:'center',fontSize:18,fontWeight:800,color:C.teal}}>
          🔒 https://your-project.live · Published!
        </div>
      </div>
    </div>;
  }

  if(slide.kind==='scheduleDetails'){
    const cards=[
      {kh:'រយៈពេលសិក្សា',en:`${POSTER_HOURS} HOURS (${TOTAL_SESSIONS} Sessions)`,sub:`${TOTAL_WEEKS} Weeks · 2 Sessions/Week`,col:C.teal},
      {kh:'កម្រិតសិក្សា',en:'BEGINNER LEVEL',sub:'No coding experience required',col:C.sky},
      {kh:'ថ្ងៃចូលរៀន',en:`START: ${START_DATE}`,sub:'ONLINE CLASS (Weekday)',col:C.amber},
      {kh:'លទ្ធផលសិក្សា',en:'16 LEARNING OUTCOMES',sub:'LO1 → LO16 Portfolio & Guide',col:C.violet},
    ];
    return <div style={{height:'100%',display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
      {cards.map((c,i)=>{
        const s=pop(frame,4+i*8);
        return <div key={c.en} style={{padding:'18px 20px',borderRadius:22,border:`2.5px solid ${c.col}`,background:c.col+'16',display:'flex',flexDirection:'column',justifyContent:'center',transform:`scale(${.86+.14*s})`,opacity:s,boxShadow:`0 0 24px ${c.col}24`}}>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.55,color:c.col}}>{c.kh}</div>
          <div style={{fontFamily:FONT,fontSize:28,fontWeight:800,color:C.text,marginTop:6}}>{c.en}</div>
          <div style={{fontSize:18,fontWeight:700,color:C.dim,marginTop:6}}>{c.sub}</div>
        </div>;
      })}
    </div>;
  }

  return null;
};
const colors=[C.teal,C.sky,C.violet,C.amber];
