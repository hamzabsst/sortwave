import React, {useEffect,useMemo,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {catalog,trace} from './algorithms'
import Icon from './Icon'
import './style.css'

const initial = [34,64,45,78,23,51,87,40,73,29,56,97,68,39,17,80,60,92,47,72,31,55,84,42,66,19,76,50,94,36,62,26,81,46,70,99,53,22,64,41,86,33,71,49,91,59,27,75]
const speeds = [0.25,0.5,1,2,4,8]
const names = Object.keys(catalog)
const pages = ['Visualizer','Compare','Algorithms']

function Button({icon,label,children,...props}) {
  return <button aria-label={label} title={label} {...props}><Icon name={icon}/>{children}</button>
}

function AlgorithmSelect({value,onChange,label}) {
  return <div className="select"><Icon name="Layers"/><select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}>
    {names.map(n=><option key={n}>{n}</option>)}
  </select><Icon name="Down" size={16}/></div>
}

function Slider({label,value,max,min=0,onChange,display}) {
  return <label className="slider">{label}
    <input type="range" aria-label={label} aria-valuetext={String(display??value)} min={min} max={max} value={value}
      style={{'--pct':(value-min)/(max-min)*100+'%'}} onChange={e=>onChange(Number(e.target.value))}/>
    <b>{display??value}</b></label>
}

function Chart({frame,name}) {
  const {values,active,pivot,fixed,comparisons,swaps} = frame
  const max = Math.max(...values)
  return <section className="chart">
    {name && <div className="row caption"><strong>{name}</strong><span>{comparisons} comparisons · {swaps} swaps</span></div>}
    <div className="bars" role="img" aria-label={'Array: '+values.join(', ')} style={{gap:'min(7px,'+25/values.length+'%)'}}>
      {values.map((v,i)=><div key={i} title={'Index '+i+' · Value '+v}
        className={fixed.includes(i)?'sorted':i===pivot?'pivot':active.includes(i)?'active':''}
        style={{height:v/max*96+'%'}}>{values.length<=12 && <small>{v}</small>}</div>)}
    </div>
  </section>
}

function Complexity({name}) {
  const data = catalog[name]
  return <div className="complexity">{['best','average','worst','space'].map((k,i)=>
    <div key={k}><span>{['Best','Average','Worst','Avg. space'][i]}</span><code>O({data[k]})</code></div>)}</div>
}

function Details({name,frame}) {
  const [copied,setCopied]=useState(false)
  const code=catalog[name].code
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(()=>setCopied(false),1400)
    } catch {window.prompt('Copy pseudocode',code)}
  }
  return <div className="details">
    <section className="card info">
      <h2><Icon name="Stats" size={22}/>Live metrics</h2>
      <div className="numbers">
        <div>Comparisons<strong>{frame.comparisons}</strong></div>
        <div>Swaps<strong>{frame.swaps}</strong></div>
        <div>Array size<strong>{frame.values.length}</strong></div>
      </div>
      <hr/><h2>{name}</h2><p>{catalog[name].description}</p>
      <Complexity name={name}/>
    </section>
    <section className="card code">
      <div className="row"><h2><Icon name="Code" size={22}/>Pseudocode</h2><Button icon={copied?'Check':'Copy'} label={copied?'Copied':'Copy pseudocode'} onClick={copy}/></div>
      <pre>{code.split('\n').map((line,i)=><div className={frame.line===i+1?'highlight':''} key={i}><em>{i+1}</em>{line.split(/\b(if|for|while|return|from|to|down|break|not|swap|quickSort|bubbleSort|insertionSort|selectionSort)\b/g).map((s,j)=>j%2?<b key={j}>{s}</b>:s)}</div>)}</pre>
    </section>
  </div>
}

function Modal({kind,values,apply,close}) {
  const ref=useRef(null)
  const [error,setError]=useState('')
  useEffect(()=>{ref.current.showModal()},[])
  function submit(e) {
    e.preventDefault()
    const raw=e.target.elements.data.value.trim()
    const list=raw.split(/[\s,]+/).map(Number)
    if(!/^[\d,\s]+$/.test(raw)||list.length<2||list.length>80||list.some(v=>v<1||v>999))
      return setError('Enter 2–80 whole numbers from 1 to 999.')
    apply(list)
    close()
  }
  return <dialog ref={ref} onCancel={close} aria-label={kind}>
    <div className="row"><h2>{kind}</h2><Button label="Close" icon="Close" onClick={close}/></div>
    {kind==='Custom array'?<form onSubmit={submit}>
      <p>Enter 2–80 integers from 1 to 999, separated by commas or spaces.</p>
      <textarea name="data" aria-label="Array values" defaultValue={values.join(', ')} rows="5"/>
      {error&&<p role="alert">{error}</p>}
      <div className="actions">{['Sorted','Reversed','Few unique'].map((mode,i)=><button type="button" key={mode} onClick={e=>{
        e.currentTarget.form.elements.data.value=(i===2?values.map(()=>20+Math.floor(Math.random()*4)*20):[...values].sort((a,b)=>i?b-a:a-b)).join(', ')
      }}>{mode}</button>)}</div>
      <button className="primary">Apply array</button>
    </form>:['Space|Play / pause','←|Previous step','→|Next step','R|Reset','End|Jump to end'].map(entry=>{
      const [key,text]=entry.split('|')
      return <p className="row" key={key}>{text}<kbd>{key}</kbd></p>
    })}
  </dialog>
}

function App() {
  const [dark,setDark]=useState(()=>{try{return localStorage.getItem("theme")==="dark"}catch{return false}})
  const [page,setPage]=useState(pages[0])
  const [name,setName]=useState(names[0])
  const [second,setSecond]=useState(names[1])
  const [values,setValues]=useState(initial)
  const [speed,setSpeed]=useState(2)
  const [step,setStep]=useState(0)
  const [playing,setPlaying]=useState(false)
  const [modal,setModal]=useState('')
  const compare=page==='Compare'
  const frames=useMemo(()=>trace(name,values),[name,values])
  const other=useMemo(()=>compare?trace(second,values):[],[compare,second,values])
  const last=Math.max(frames.length,other.length)-1
  const frame=frames[Math.min(step,frames.length-1)]
  const current=other[Math.min(step,other.length-1)]

  function seek(n) {
    setPlaying(false)
    setStep(Math.max(0,Math.min(n,last)))
  }
  function toggle() {
    if(step===last) setStep(0)
    setPlaying(!playing)
  }
  function generate(n) {
    seek(0)
    setValues(Array.from({length:n},()=>Math.floor(Math.random()*93)+8))
  }
  function choose(n,isSecond=false) {
    seek(0)
    if(isSecond) {
      if(n===name) setName(second)
      setSecond(n)
    } else {
      if(n===second) setSecond(name)
      setName(n)
    }
  }
  useEffect(()=>{
    if(!playing) return
    if(step===last) {setPlaying(false);return}
    const timer=setTimeout(()=>setStep(s=>s+1),100/speeds[speed])
    return ()=>clearTimeout(timer)
  },[step,playing,speed,last])
  useEffect(()=>{
    function onKey(e) {
      if(modal||page==='Algorithms'||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input, select, textarea')||(e.target.matches('button')&&e.key===' ')) return
      const action={' ':toggle,ArrowLeft:()=>seek(step-1),ArrowRight:()=>seek(step+1),r:()=>seek(0),End:()=>seek(last)}[e.key]
      if(action){e.preventDefault();action()}
    }
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  })
  function open(kind) {setPlaying(false);setModal(kind)}
  return <div className={dark?'app dark':'app'}>
    <header><div className="wrap row">
      <div className="brand"><div className="mark">{[14,25,34,21,13].map(h=><i style={{height:h}} key={h}/>)}</div>Sortwave</div>
      <nav>{pages.map(p=><button key={p} aria-current={page===p?'page':undefined} onClick={()=>{seek(0);setPage(p)}}><Icon name={p} size={17}/>{p}</button>)}</nav>
      <div className="tools"><Button label="Keyboard shortcuts" icon="Keyboard" onClick={()=>open('Keyboard shortcuts')}/>
      <Button label={dark?'Light mode':'Dark mode'} icon={dark?'Sun':'Moon'} onClick={()=>{setDark(!dark);try{localStorage.setItem("theme",dark?"light":"dark")}catch{}}}/></div>
    </div></header>
    <main className="wrap">
      <div className="row heading"><h1>{compare?'Compare algorithms':page==='Algorithms'?'Algorithm library':'Sorting visualizer'}</h1>
        {page!=='Algorithms'&&<div className="actions">
          <Button icon="Custom" label="Custom array" onClick={()=>open('Custom array')}>Custom array</Button>
          <Button className="primary" icon="Shuffle" label="New array" onClick={()=>generate(values.length)}>New array</Button>
        </div>}
      </div>
      {page==='Algorithms'?<div className="library">{names.map(n=><section className="card info" key={n}>
        <h2>{n}</h2><p>{catalog[n].description}</p><Complexity name={n}/>
        <Button className="primary" label={'Visualize '+n} icon="Visualizer" onClick={()=>{choose(n);setPage('Visualizer')}}>Visualize</Button>
      </section>)}</div>:<>
        <section className="card stage">
          <div className="toolbar">
            <AlgorithmSelect label="Algorithm" value={name} onChange={n=>choose(n)}/>
            {compare&&<AlgorithmSelect label="Second algorithm" value={second} onChange={n=>choose(n,true)}/>}
            <Slider label="Array size" min={2} max={80} value={values.length} onChange={generate}/>
            <Slider label="Speed" max={speeds.length-1} value={speed} display={speeds[speed]+'×'} onChange={setSpeed}/>
          </div>
          <div className="graphs">
            <Chart frame={frame} name={compare?name:''}/>
            {compare&&<Chart frame={current} name={second}/>}
          </div>
          <div className="legend">{['Default','Active','Pivot','Sorted'].map(l=><span key={l}><i className={l.toLowerCase()}/>{l}</span>)}</div>
          <div className="player">
            <div className="transport">
              <Button label="Reset" icon="Reset" onClick={()=>seek(0)}/>
              <Button label="Previous step" icon="Previous" disabled={!step} onClick={()=>seek(step-1)}/>
              <Button className="primary play" icon={playing?'Pause':'Play'} label={playing?'Pause':step===last?'Replay':'Play'} onClick={toggle}/>
              <Button label="Next step" icon="Next" disabled={step===last} onClick={()=>seek(step+1)}/>
              <Button label="Jump to end" icon="End" onClick={()=>seek(last)}/>
            </div>
            <Slider label="Step" max={last} value={step} display={step+' / '+last} onChange={seek}/>
          </div>
        </section>
        {compare?<div className="library">{[name,second].map((n,i)=><section className="card info" key={n}><h2>{n}</h2>
          <p>{(i?current:frame).line?'In progress':'Complete'} · {Math.min(step,(i?other:frames).length-1)} steps</p><Complexity name={n}/></section>)}</div>:<Details name={name} frame={frame}/>}
      </>}
    </main>
    {modal&&<Modal kind={modal} values={values} apply={list=>{seek(0);setValues(list)}} close={()=>setModal('')}/>}
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
