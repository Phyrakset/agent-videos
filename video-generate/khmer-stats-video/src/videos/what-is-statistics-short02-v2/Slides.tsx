import React from 'react';
import {interpolate,spring} from 'remotion';
import {C,FONT,KHMER} from '../../theme';
import {Slide,descValues,descMean,descMedian,descMode,descSampleSD,freqTable,surveyData,surveyTotal,generalProp,wilsonCI,segments} from './config';

// All visual datasets are explicitly labeled as illustrative teaching examples and match calculations.json.
export const prog=(f:number,a=0,b=30)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const pop=(f:number,a:number)=>spring({frame:Math.max(0,f-a),fps:30,config:{damping:13}});
const colors=[C.teal,C.sky,C.violet,C.amber];

export const HookDomains:React.FC<{frame:number}>=({frame})=>{
  const s1=pop(frame,8),s2=pop(frame,18);
  return <div style={{display:'flex',gap:16}}>
    <div style={{flex:1,padding:'14px 18px',borderRadius:20,border:`2px solid ${C.teal}`,background:'#2dd4bf14',transform:`scale(${.88+.12*s1})`,opacity:s1}}>
      <div style={{fontSize:18,fontWeight:800,color:C.teal,letterSpacing:1.5}}>01 · SURVEYS</div>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.6,marginTop:4}}>ការស្ទង់មតិ</div>
      <div style={{display:'flex',gap:8,marginTop:6}}>
        {['A: 45%','B: 30%','C: 25%'].map((t,i)=><span key={t} style={{fontSize:17,fontWeight:800,padding:'4px 10px',borderRadius:10,background:i===0?C.teal+'33':'#ffffff12',color:i===0?C.teal:C.dim}}>{t}</span>)}
      </div>
    </div>
    <div style={{flex:1,padding:'14px 18px',borderRadius:20,border:`2px solid ${C.sky}`,background:'#60a5fa14',transform:`scale(${.88+.12*s2})`,opacity:s2}}>
      <div style={{fontSize:18,fontWeight:800,color:C.sky,letterSpacing:1.5}}>02 · MEDICAL RESEARCH</div>
      <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.6,marginTop:4}}>ការស្រាវជ្រាវវេជ្ជសាស្ត្រ</div>
      <svg width="100%" height="36" viewBox="0 0 240 36" style={{marginTop:4}}>
        <path d="M0 22 H55 L70 6 L86 32 L102 14 L116 22 H240" fill="none" stroke={C.sky} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300*(1-prog(frame,18,55))}/>
      </svg>
    </div>
  </div>;
};

export const TeachingVisual:React.FC<{slide:Slide;frame:number;frames:number;cueIndex:number;cueStartFrame:number}>=({slide,frame,frames,cueIndex,cueStartFrame})=>{
  if(slide.kind==='definition'){
    const steps=[['១. ការប្រមូល','Collect',C.teal],['២. ការវិភាគ','Analyze',C.sky],['៣. ការបង្ហាញ','Present',C.amber]] as const;
    const showBranches=cueIndex>0||frame>frames*.55;
    return <div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div>
        <div style={{fontSize:18,fontWeight:800,color:C.amber,letterSpacing:2,marginBottom:10}}>WHAT STATISTICS DEALS WITH</div>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          {steps.map(([kh,en,col],i)=>{
            const s=pop(frame,4+i*10);
            return <React.Fragment key={en}>
              <div style={{flex:1,padding:'14px 12px',borderRadius:18,border:`2px solid ${col}`,background:col+'15',textAlign:'center',transform:`scale(${.85+.15*s})`,opacity:s}}>
                <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.6,color:col}}>{kh}</div>
                <div style={{fontSize:20,fontWeight:800,color:C.text,marginTop:2}}>{en} Data</div>
              </div>
              {i<2&&<div style={{fontSize:26,color:C.dim,fontWeight:800,opacity:s}}>→</div>}
            </React.Fragment>;
          })}
        </div>
      </div>
      <div>
        <div style={{fontSize:18,fontWeight:800,color:showBranches?C.teal:C.dim,letterSpacing:2,marginBottom:10}}>TWO MAIN BRANCHES · ពីរផ្នែកសំខាន់ៗ</div>
        <div style={{display:'flex',gap:16}}>
          {[
            ['ស្ថិតិពិពណ៌នា','Descriptive Statistics','Summarize sample data',C.teal],
            ['ស្ថិតិអនុមាន','Inferential Statistics','Sample → Population',C.sky],
          ].map(([kh,en,sub,col],i)=>{
            const s=pop(frame,showBranches?Math.min(cueStartFrame,Math.round(frames*.48))+i*8:Math.round(frames*.48)+i*8);
            return <div key={en} style={{flex:1,padding:'16px 18px',borderRadius:20,border:`2.5px solid ${showBranches?col:'#ffffff25'}`,background:showBranches?col+'18':'#ffffff06',transform:`scale(${.88+.12*s})`,opacity:Math.max(.35,s),boxShadow:showBranches?`0 0 28px ${col}28`:'none'}}>
              <div style={{fontFamily:KHMER,fontWeight:700,fontSize:28,lineHeight:1.6,color:col}}>{kh}</div>
              <div style={{fontSize:21,fontWeight:800,color:C.text,marginTop:2}}>{en}</div>
              <div style={{fontSize:18,color:C.dim,marginTop:4,fontWeight:700}}>{sub}</div>
            </div>;
          })}
        </div>
      </div>
    </div>;
  }

  if(slide.kind==='descCenter'){
    const showMetrics=cueIndex>0||frame>frames*.42;
    const spoken=segments.find(s=>s.id===slide.id)?.cues[cueIndex]?.text??'';
    const metrics=[
      {kh:'មធ្យមភាគ',en:'Mean (x̄)',val:descMean.toFixed(1),sub:'20 ÷ 5 = 4.0',col:C.teal},
      {kh:'មេដ្យាន',en:'Median',val:String(descMedian),sub:'Middle (3rd of 5)',col:C.sky},
      {kh:'ម៉ូដ',en:'Mode',val:String(descMode),sub:'Most frequent (×2)',col:C.amber},
    ];
    return <div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div style={{padding:'14px 18px',borderRadius:20,border:'1.5px solid #ffffff25',background:'#ffffff08'}}>
        <div style={{display:'flex',flexDirection:'column',alignItems:'flex-start',gap:6,marginBottom:10}}>
          <span style={{fontSize:18,fontWeight:800,color:C.teal,letterSpacing:1.5}}>ILLUSTRATIVE SAMPLE DATA (n = 5)</span>
          <span style={{fontSize:25,color:C.text,fontWeight:800}}>2 + 3 + 3 + 4 + 8 = 20</span>
        </div>
        <div style={{display:'flex',gap:14,justifyContent:'center'}}>
          {descValues.map((v,i)=>{
            const s=pop(frame,4+i*5);
            const isMid=i===2;
            const isMode=v===3;
            return <div key={i} style={{flex:1,textAlign:'center',padding:'12px 0',borderRadius:16,border:`2.5px solid ${isMid?C.sky:isMode?C.amber:'#ffffff30'}`,background:isMid?'#60a5fa24':isMode?'#fbbf241c':'#ffffff0a',transform:`scale(${.8+.2*s})`,opacity:s}}>
              <div style={{fontSize:38,fontWeight:800,color:isMid?C.sky:isMode?C.amber:C.text}}>{v}</div>
              <div style={{fontSize:15,fontWeight:800,color:C.dim,marginTop:2}}>{isMid?'Median & Mode':isMode?'Mode':'x_'+(i+1)}</div>
            </div>;
          })}
        </div>
      </div>
      <div style={{display:'flex',gap:14}}>
        {metrics.map((m,i)=>{
          const s=pop(frame,(showMetrics?Math.min(cueStartFrame,30):30)+i*8);
          const focus=spoken.includes(m.kh)||(i===0&&spoken.includes('ផលបូក'));
          return <div key={m.en} style={{flex:1,padding:'16px 14px',borderRadius:20,border:`2.5px solid ${m.col}`,boxShadow:focus?`0 0 25px ${m.col}50`:'none',background:m.col+(focus?'30':'16'),textAlign:'center',transform:`scale(${.85+.15*s})`,opacity:Math.max(.25,s)}}>
            <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.6,color:m.col}}>{m.kh}</div>
            <div style={{fontSize:19,fontWeight:800,color:C.text}}>{m.en}</div>
            <div style={{fontFamily:FONT,fontSize:44,fontWeight:800,color:m.col,marginTop:6}}>{m.val}</div>
            <div style={{fontSize:16,color:C.dim,fontWeight:700,marginTop:4}}>{m.sub}</div>
          </div>;
        })}
      </div>
    </div>;
  }

  if(slide.kind==='descSpread'){
    const barP=prog(frame,12,48);
    return <div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div style={{padding:'12px 18px',borderRadius:18,border:`2px solid ${C.amber}`,background:'#fbbf2414',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:25,lineHeight:1.55,color:C.amber}}>គម្លាតស្តង់ដារគំរូ · Sample Standard Deviation</div>
          <div style={{fontSize:18,color:C.dim,fontWeight:700,marginTop:2}}>s = √[Σ(xᵢ − x̄)² / (n − 1)] = √(22 / 4) = √5.5</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:44,fontWeight:800,color:C.amber}}>s ≈ {descSampleSD.toFixed(2)}</div>
          <div style={{fontSize:16,color:C.dim,fontWeight:700}}>Illustrative sample (n = 5)</div>
        </div>
      </div>
      <div style={{display:'flex',gap:16,flex:1,marginTop:14}}>
        <div style={{flex:1,padding:'14px 16px',borderRadius:20,border:`2px solid ${C.teal}88`,background:'#ffffff07',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div>
            <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.55,color:C.teal}}>តារាងប្រេកង់ · Frequency Table</div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,fontSize:19,fontWeight:800,textAlign:'center',marginTop:6}}>
            <div style={{padding:'6px',background:'#ffffff14',borderRadius:8,color:C.teal}}>Value (x)</div>
            <div style={{padding:'6px',background:'#ffffff14',borderRadius:8,color:C.teal}}>Freq (f)</div>
            {freqTable.map(r=><React.Fragment key={r.val}>
              <div style={{padding:'5px',background:'#ffffff08',borderRadius:8}}>{r.val}</div>
              <div style={{padding:'5px',background:r.freq===2?'#2dd4bf28':'#ffffff08',borderRadius:8,color:r.freq===2?C.teal:C.text}}>{r.freq}</div>
            </React.Fragment>)}
          </div>
          <div style={{fontSize:16,color:C.dim,textAlign:'center',fontWeight:700,marginTop:4}}>Total Σf = 1 + 2 + 1 + 1 = 5</div>
        </div>
        <div style={{flex:1.15,padding:'14px 16px',borderRadius:20,border:`2px solid ${C.sky}88`,background:'#ffffff07',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:24,lineHeight:1.55,color:C.sky}}>ក្រាហ្វប្រេកង់ · Frequency Chart</div>
          <svg width="100%" height="190" viewBox="0 0 320 185">
            <line x1="36" y1="20" x2="36" y2="145" stroke="#ffffff44" strokeWidth="2"/>
            <line x1="36" y1="145" x2="305" y2="145" stroke="#ffffff66" strokeWidth="2"/>
            {[1,2].map(fVal=><g key={fVal}>
              <line x1="30" y1={145-fVal*52} x2="305" y2={145-fVal*52} stroke="#ffffff18" strokeDasharray="4 4"/>
              <text x="22" y={150-fVal*52} fill={C.dim} fontSize="16" fontWeight="700" textAnchor="end">{fVal}</text>
            </g>)}
            {freqTable.map((r,i)=>{
              const h=r.freq*52*barP;
              const x=55+i*62;
              return <g key={r.val}>
                <rect x={x} y={145-h} width={42} height={h} rx={7} fill={r.freq===2?C.teal:C.sky}/>
                <text x={x+21} y={145-h-8} fill={C.text} fontSize="17" fontWeight="800" textAnchor="middle" opacity={barP}>{r.freq}</text>
                <text x={x+21} y={168} fill={C.dim} fontSize="18" fontWeight="800" textAnchor="middle">x={r.val}</text>
              </g>;
            })}
          </svg>
          <div style={{fontSize:16,color:C.dim,textAnchor:'middle',textAlign:'center',fontWeight:700}}>Illustrative frequency bar chart</div>
        </div>
      </div>
    </div>;
  }

  if(slide.kind==='inferSample'){
    const sampleIdx=[2,5,9,14,17,21,26,30,33,38];
    const inferPhase=cueIndex>0||frame>frames*.48;
    const arrowP=prog(frame,inferPhase?Math.min(cueStartFrame,Math.round(frames*.45)):Math.round(frames*.45),Math.round(frames*.75));
    return <div style={{height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
      <div style={{display:'flex',gap:16,alignItems:'center',flex:1}}>
        <div style={{flex:1.15,height:'100%',padding:'16px',borderRadius:22,border:`2.5px solid ${C.teal}`,background:'#2dd4bf12',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div>
            <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.55,color:C.teal}}>ទិន្នន័យគំរូ · Sample Data</div>
            <div style={{fontSize:18,color:C.dim,fontWeight:700}}>Observed subset (n selected)</div>
          </div>
          <svg width="100%" height="185" viewBox="0 0 260 175">
            {Array.from({length:10},(_,i)=>{
              const cx=42+(i%5)*44,cy=52+Math.floor(i/5)*62;
              const s=pop(frame,4+i*3);
              return <circle key={i} cx={cx} cy={cy} r={14*s} fill={C.teal} stroke="#ffffff" strokeWidth="2"/>;
            })}
            <text x="130" y="162" fill={C.teal} fontSize="18" fontWeight="800" textAnchor="middle">Sample statistic (x̄, p̂)</text>
          </svg>
        </div>

        <div style={{display:'flex',flexDirection:'column',alignItems:'center',width:95}}>
          <div style={{fontSize:17,fontWeight:800,color:C.amber,textAlign:'center',opacity:arrowP}}>INFER</div>
          <svg width="90" height="50" viewBox="0 0 90 50">
            <line x1="6" y1="25" x2={6+68*arrowP} y2="25" stroke={C.amber} strokeWidth="5" strokeLinecap="round"/>
            <path d="M62 12 L80 25 L62 38" fill="none" stroke={C.amber} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={arrowP}/>
          </svg>
          <div style={{fontFamily:KHMER,fontSize:18,fontWeight:700,color:C.amber,textAlign:'center',lineHeight:1.5,opacity:arrowP}}>សន្និដ្ឋាន</div>
        </div>

        <div style={{flex:1.35,height:'100%',padding:'16px',borderRadius:22,border:`2.5px solid ${inferPhase?C.sky:'#ffffff28'}`,background:inferPhase?'#60a5fa14':'#ffffff06',display:'flex',flexDirection:'column',justifyContent:'space-between',boxShadow:inferPhase?`0 0 30px ${C.sky}30`:'none'}}>
          <div>
            <div style={{fontFamily:KHMER,fontWeight:700,fontSize:26,lineHeight:1.55,color:C.sky}}>ប្រជាជនគោលដៅ · Population</div>
            <div style={{fontSize:18,color:C.dim,fontWeight:700}}>Entire group of interest (N)</div>
          </div>
          <svg width="100%" height="185" viewBox="0 0 300 175">
            {Array.from({length:40},(_,i)=>{
              const cx=28+(i%8)*35,cy=26+Math.floor(i/8)*29;
              const isSample=sampleIdx.includes(i);
              return <circle key={i} cx={cx} cy={cy} r={isSample?8.5:6.5} fill={isSample?C.teal:inferPhase?C.sky:'#ffffff44'} opacity={prog(frame,8+i*.5,22+i*.5)}/>;
            })}
            <text x="150" y="166" fill={C.sky} fontSize="15" fontWeight="800" textAnchor="middle">Population parameter (μ, p) + uncertainty</text>
          </svg>
        </div>
      </div>
    </div>;
  }

  if(slide.kind==='inferTools'){
    const spoken=segments.find(s=>s.id===slide.id)?.cues[cueIndex]?.text??'';
    const active=cueIndex===0?-1:spoken.includes('Confidence')?2:spoken.includes('P-value')||spoken.includes('សម្មតិកម្មដើម')?1:0;
    const tools=[
      {title:'Hypothesis Testing',kh:'វាយតម្លៃសេចក្តីអះអាង',detail:'Compare the sample evidence with a stated null hypothesis.',badge:'H₀ vs H₁',color:C.amber},
      {title:'P-value',kh:'លទ្ធផលកម្រកម្រិតណា បើ H₀ ពិត?',detail:'Under H₀ and its assumptions: probability of a result at least as extreme as observed.',badge:'Not P(H₀ is true)',color:C.teal},
      {title:'Confidence Interval',kh:'ចន្លោះប៉ាន់ប្រមាណ',detail:'An interval estimate expresses uncertainty about a population parameter.',badge:'Estimate + uncertainty',color:C.violet},
    ];
    const chosen=tools[Math.max(0,active)];
    return <div style={{height:'100%',display:'flex',flexDirection:'column',gap:20}}>
      <div style={{display:'flex',gap:12}}>{tools.map((t,i)=><div key={t.title} style={{flex:1,padding:16,borderRadius:18,border:`2px solid ${active===i?t.color:'#ffffff25'}`,color:t.color,fontSize:23,fontWeight:800,textAlign:'center'}}>{t.title}</div>)}</div>
      <div style={{flex:1,padding:28,borderRadius:24,border:`2px solid ${chosen.color}`,background:chosen.color+'12'}}>
        <div style={{fontFamily:KHMER,fontSize:32,fontWeight:700,lineHeight:1.6,color:chosen.color}}>{active<0?'តេស្តសេចក្តីអះអាង និងប៉ាន់ប្រមាណ':chosen.kh}</div>
        <div style={{fontSize:26,lineHeight:1.6,marginTop:18}}>{active<0?'Ask a question → evaluate evidence → express uncertainty.':chosen.detail}</div>
        <div style={{display:'inline-block',padding:'12px 18px',borderRadius:14,background:'#06152f',fontSize:24,color:chosen.color,marginTop:20}}>{active<0?'Three tools · different purposes':chosen.badge}</div>
      </div>
    </div>;
  }

  if(slide.kind==='surveyExample'){
    const isInfer=slide.id==='s08';
    const barP=prog(frame,8,45);
    const ciP=prog(frame,isInfer?Math.min(cueStartFrame,Math.round(frames*.48)):Math.round(frames*.48),Math.round(frames*.8));
    const lowPct=(wilsonCI[0]*100).toFixed(1);
    const highPct=(wilsonCI[1]*100).toFixed(1);
    return <div style={{height:'100%',display:'flex',gap:16}}>
      <div style={{flex:1,padding:'16px 18px',borderRadius:22,border:`2.5px solid ${!isInfer?C.teal:'#2dd4bf66'}`,background:!isInfer?'#2dd4bf16':'#ffffff07',display:'flex',flexDirection:'column',justifyContent:'space-between',boxShadow:!isInfer?`0 0 28px ${C.teal}28`:'none'}}>
        <div>
          <div style={{fontSize:17,fontWeight:800,color:C.teal,letterSpacing:1.5}}>DESCRIPTIVE · ស្ថិតិពិពណ៌នា</div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:25,lineHeight:1.55,marginTop:2}}>សង្ខេបចម្លើយមនុស្ស n = {surveyTotal} នាក់</div>
          <div style={{fontSize:17,color:C.dim,fontWeight:700}}>Illustrative newspaper survey (45+30+25=100)</div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:12,margin:'10px 0'}}>
          {surveyData.map(item=><div key={item.label}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:19,fontWeight:800,marginBottom:4}}>
              <span>{item.label}</span>
              <span style={{color:item.color}}>{item.count} ({item.count}%)</span>
            </div>
            <div style={{height:16,borderRadius:8,background:'#ffffff14',overflow:'hidden'}}>
              <div style={{height:'100%',width:`${item.count*barP}%`,background:item.color,borderRadius:8}}/>
            </div>
          </div>)}
        </div>
        <div style={{padding:'10px 12px',borderRadius:14,background:'#06152fcc',border:`1.5px solid ${C.teal}66`,textAlign:'center'}}>
          <span style={{fontSize:20,fontWeight:800,color:C.teal}}>Sample summary: {(generalProp*100).toFixed(0)}% prefer General</span>
        </div>
      </div>

      <div style={{flex:1,padding:'16px 18px',borderRadius:22,border:`2.5px solid ${isInfer?C.sky:'#ffffff25'}`,background:isInfer?'#60a5fa18':'#ffffff06',display:'flex',flexDirection:'column',justifyContent:'space-between',opacity:isInfer?1:.55,boxShadow:isInfer?`0 0 28px ${C.sky}30`:'none'}}>
        <div>
          <div style={{fontSize:17,fontWeight:800,color:C.sky,letterSpacing:1.5}}>INFERENTIAL · ស្ថិតិអនុមាន</div>
          <div style={{fontFamily:KHMER,fontWeight:700,fontSize:25,lineHeight:1.55,marginTop:2}}>ប៉ាន់ប្រមាណចំណូលចិត្តប្រជាជនគោលដៅ</div>
          <div style={{fontSize:17,color:C.dim,fontWeight:700}}>Target population preference (with uncertainty)</div>
        </div>
        <svg width="100%" height="145" viewBox="0 0 340 145">
          <line x1="25" y1="85" x2="315" y2="85" stroke="#ffffff44" strokeWidth="2.5"/>
          {[0.2,0.3,0.4,0.5,0.6,0.7].map(v=>{
            const x=25+(v-0.2)/0.5*290;
            return <g key={v}>
              <line x1={x} y1="79" x2={x} y2="91" stroke="#ffffff88" strokeWidth="2"/>
              <text x={x} y="112" fill={C.dim} fontSize="15" fontWeight="700" textAnchor="middle">{Math.round(v*100)}%</text>
            </g>;
          })}
          {(()=>{
            const xLow=25+(wilsonCI[0]-0.2)/0.5*290;
            const xHigh=25+(wilsonCI[1]-0.2)/0.5*290;
            const xEst=25+(generalProp-0.2)/0.5*290;
            return <>
              <line x1={xLow} y1="52" x2={xLow+(xHigh-xLow)*ciP} y2="52" stroke={C.sky} strokeWidth="10" strokeLinecap="round"/>
              <circle cx={xEst} cy="52" r="10" fill={C.amber} stroke="#06152f" strokeWidth="3"/>
              <text x={xEst} y="30" fill={C.amber} fontSize="17" fontWeight="800" textAnchor="middle">p̂ = 45%</text>
              <text x="170" y="136" fill={C.sky} fontSize="16" fontWeight="800" textAnchor="middle" opacity={ciP}>95% Wilson CI: {lowPct}% – {highPct}%</text>
            </>;
          })()}
        </svg>
        <div style={{padding:'10px 12px',borderRadius:14,background:'#06152fcc',border:`1.5px solid ${C.sky}66`,textAlign:'center'}}>
          <div style={{fontSize:18,fontWeight:800,color:C.sky}}>Population CI: {lowPct}%–{highPct}%</div>
          <div style={{fontSize:14,color:C.dim,fontWeight:700,marginTop:2}}>Independent representative random sample</div>
        </div>
      </div>
    </div>;
  }

  if(slide.kind==='summary')return <div style={{display:'flex',flexDirection:'column',height:'100%',gap:20}}>
    <div style={{display:'flex',gap:20,flex:1}}>{[['Descriptive','Observed data','សង្ខេបទិន្នន័យដែលមាន',C.teal],['Inferential','Target population','ប៉ាន់ប្រមាណដោយមានភាពមិនប្រាកដប្រជា',C.sky]].map(([title,subtitle,kh,color])=><div key={title} style={{flex:1,padding:25,borderRadius:22,border:`2px solid ${color}`,background:color+'15'}}><div style={{fontSize:30,fontWeight:800,color}}>{title}</div><div style={{fontSize:24,marginTop:20}}>{subtitle}</div><div style={{fontFamily:KHMER,fontSize:27,lineHeight:1.65,marginTop:20}}>{kh}</div></div>)}</div>
    <div style={{padding:20,borderRadius:18,background:'#fbbf2412',border:'1px solid #fbbf2460',fontSize:25,color:C.amber,textAlign:'center'}}>Representative sampling + stated uncertainty</div>
  </div>;
  return null;
};

