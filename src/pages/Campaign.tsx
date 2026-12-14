import { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useParams } from 'react-router-dom';
import { Heart, Ticket, HandHeart, Grid3X3, CreditCard, ChevronRight, ArrowLeft, ShieldCheck, CalendarDays, Users, CheckCircle2, QrCode, Menu, X } from 'lucide-react';
import './campaign.css';

const raffles = [
 {id:'arte-cultura',name:'Rifa Arte e Cultura',prize:'Violão',description:'Participe desta ação e concorra a um prêmio especial. Sua colaboração fortalece os projetos da instituição.',price:10,image:'/images/rifas/premio-arte-cultura.png',sold:38,total:100},
 {id:'cesta-especial',name:'Rifa Cesta Especial',prize:'Cesta de flores e chocolates',description:'Uma cesta preparada com carinho para tornar a campanha ainda mais especial.',price:5,image:'/images/rifas/premio-cesta-especial.png',sold:52,total:100},
 {id:'experiencia-especial',name:'Rifa Experiência Especial',prize:'Automóvel',description:'Apoie a Casa São Domingos Sávio e participe desta oportunidade especial.',price:20,image:'/images/rifas/premio-experiencia-especial.png',sold:24,total:200},
];
const money=(v:number)=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    ['/inicio', 'Início', Heart],
    ['/rifas', 'Rifas', Ticket],
    ['/vaquinha', 'Vaquinha', HandHeart],
    ['/bingo', 'Bingo', Grid3X3],
  ] as const;

  return (
    <header className="campaign-header">
      <Link to="/inicio" className="campaign-brand">
        <img src="/images/casa-sao-domingos-savio.png" alt="Casa São Domingos Sávio" />
        <span>
          <b>Casa São Domingos Sávio</b>
          <small>JOGOS BENEFICENTES</small>
        </span>
      </Link>

      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'campaign-nav open' : 'campaign-nav'}>
        {nav.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export function CampaignLayout() {
  return (
    <div className="campaign-app">
      <Header />
      <main className="campaign-main">
        <Outlet />
      </main>
      <footer className="campaign-footer">
        <div>
          <img src="/images/casa-sao-domingos-savio.png" alt="" />
          <span>
            <b>Casa São Domingos Sávio</b>
            <small>Solidariedade que transforma vidas.</small>
          </span>
        </div>
        <span>© {new Date().getFullYear()} • Jogos Beneficentes</span>
      </footer>
    </div>
  );
}
function PageHeading({eyebrow,title,desc}:{eyebrow:string,title:string,desc:string}){return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>}
function Progress({value}:{value:number}){return <div className="progress-wrap"><div className="progress-track"><span style={{width:`${Math.min(100,value)}%`}}/></div><small>{value}% arrecadado</small></div>}
export function HomePage(){return <div className="home-page">
 <section className="home-hero home-hero-photo">
  <img className="home-hero-image" src="/images/home-hero.png" alt="Representação de São Domingos Sávio diante de uma igreja"/>
  <div className="home-hero-shade"/>
  <div className="hero-copy">
   <span className="eyebrow light">JUNTOS PODEMOS FAZER A DIFERENÇA</span>
   <h1>Participe dos nossos <em>jogos beneficentes</em></h1>
   <p>Com sua participação, você ajuda a Casa São Domingos Sávio a continuar realizando um trabalho de cuidado, acolhimento e transformação.</p>
   <div className="hero-actions"><Link className="btn btn-green" to="/rifas">Ver rifas disponíveis <ChevronRight size={17}/></Link><Link className="btn btn-outline-light" to="/vaquinha">Apoiar a instituição</Link></div>
  </div>
 </section>
 <div className="quick-stats"><div><Ticket/><span><b>Rifas solidárias</b><small>Prêmios e participação</small></span></div><div><Grid3X3/><span><b>Bingo beneficente</b><small>Diversão com propósito</small></span></div><div><HandHeart/><span><b>Vaquinha</b><small>Contribua com a causa</small></span></div></div>
 <section className="section-block"><div className="section-heading"><div><span className="eyebrow">ESCOLHA COMO PARTICIPAR</span><h2>Nossas ações beneficentes</h2><p>Encontre uma forma de contribuir e fazer parte desta iniciativa.</p></div></div><div className="action-grid"><Link to="/rifas" className="action-card"><div className="action-icon blue-bg"><Ticket/></div><div><h3>Rifas</h3><p>Escolha seus números e concorra aos prêmios disponíveis.</p><b>Conhecer rifas <ChevronRight size={15}/></b></div></Link><Link to="/vaquinha" className="action-card"><div className="action-icon green-bg"><HandHeart/></div><div><h3>Vaquinha solidária</h3><p>Faça uma contribuição e ajude a manter nossas ações.</p><b>Contribuir <ChevronRight size={15}/></b></div></Link><Link to="/bingo" className="action-card"><div className="action-icon orange-bg"><Grid3X3/></div><div><h3>Bingo</h3><p>Participe do bingo beneficente e acompanhe sua cartela.</p><b>Ver bingo <ChevronRight size={15}/></b></div></Link></div></section>
 <section className="institution-band"><img src="/images/casa-sao-domingos-fachada.png" alt="Fachada da Casa São Domingos Sávio"/><div><span className="eyebrow light">NOSSA INSTITUIÇÃO</span><h2>Solidariedade que aproxima pessoas.</h2><p>Cada participação ajuda a fortalecer a missão da Casa São Domingos Sávio. Obrigado por fazer parte dessa corrente do bem.</p></div></section>
 </div>}

export function RafflesPage(){return <><PageHeading eyebrow="PARTICIPE E CONCORRA" title="Rifas beneficentes" desc="Escolha uma das rifas disponíveis e participe dessa ação solidária."/><div className="notice-line"><ShieldCheck size={18}/><span>Ao participar, você apoia as iniciativas da Casa São Domingos Sávio.</span></div><div className="raffle-grid">{raffles.map(r=><article className="raffle-card" key={r.id}><div className="raffle-photo"><img src={r.image} alt={r.prize}/><span>RIFA BENEFICENTE</span></div><div className="raffle-content"><span className="card-kicker">PRÊMIO</span><h2>{r.prize}</h2><p>{r.description}</p><div className="raffle-meta"><span>Valor por número</span><b>{money(r.price)}</b></div><Progress value={Math.round(r.sold/r.total*100)}/><Link to={`/rifas/${r.id}`} className="btn btn-primary full">Ver detalhes da rifa <ChevronRight size={16}/></Link></div></article>)}</div></>}
export function RaffleDetailsPage(){const {id}=useParams();const r=raffles.find(x=>x.id===id);const [selected,setSelected]=useState<number[]>([]);const [name,setName]=useState('');const [email,setEmail]=useState('');const navigate=useNavigate();const numbers=useMemo(()=>Array.from({length:r?.total ?? 0},(_,i)=>i+1),[r]);if(!r)return <><PageHeading eyebrow="RIFA NÃO ENCONTRADA" title="Esta rifa não está disponível" desc="Confira as rifas disponíveis e escolha uma campanha ativa."/><Link className="btn btn-primary" to="/rifas">Voltar para rifas</Link></>;return <><Link to="/rifas" className="back-link"><ArrowLeft size={16}/> Voltar para rifas</Link><PageHeading eyebrow="DETALHES DA RIFA" title={r.name} desc="Confira as informações e escolha seus números para participar."/><div className="detail-layout"><article className="detail-card"><img className="detail-prize-image" src={r.image} alt={r.prize}/><div className="detail-body"><span className="card-kicker">PRÊMIO DA CAMPANHA</span><h2>{r.prize}</h2><p>{r.description}</p><div className="detail-facts"><span><b>{money(r.price)}</b><small>Por número</small></span><span><b>{r.total}</b><small>Números disponíveis no modelo</small></span><span><b>Beneficente</b><small>Finalidade da ação</small></span></div></div></article><aside className="selection-card"><h3>Escolha seus números</h3><p className="muted">Selecione um ou mais números disponíveis.</p><div className="number-grid">{numbers.map(n=><button key={n} type="button" disabled={n<=r.sold} aria-label={n<=r.sold?`Número ${n} indisponível no exemplo`:`Selecionar número ${n}`} className={n<=r.sold?'number unavailable':selected.includes(n)?'number selected':'number'} onClick={()=>setSelected(v=>v.includes(n)?v.filter(x=>x!==n):[...v,n])}>{String(n).padStart(2,'0')}</button>)}</div><div className="selection-total"><span>{selected.length} número(s) selecionado(s)</span><b>{money(selected.length*r.price)}</b></div><label className="form-label">Nome completo<input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome" autoComplete="name"/></label><label className="form-label">E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@email.com" autoComplete="email"/></label><button className="btn btn-primary full" disabled={!selected.length||!name.trim()||!/^\S+@\S+\.\S+$/.test(email.trim())} onClick={()=>{sessionStorage.setItem('participacao',JSON.stringify({tipo:'Rifa',nome:r.name,numeros:selected,nomeParticipante:name.trim(),email,total:selected.length*r.price,criadoEm:new Date().toISOString()}));navigate('/pagamento');}}>Continuar para pagamento <ChevronRight size={16}/></button><small className="demo-note">Demonstração: os números indisponíveis são dados de exemplo. A seleção não reserva números nem confirma participação oficial.</small></aside></div></>}
export function FundraisingPage(){const [amount,setAmount]=useState(30);const [custom,setCustom]=useState('');const [name,setName]=useState('');const [email,setEmail]=useState('');const value=custom.trim()?Number(custom.replace(',','.')):amount;const navigate=useNavigate();return <><PageHeading eyebrow="SUA AJUDA É IMPORTANTE" title="Vaquinha solidária" desc="Toda contribuição é bem-vinda. Escolha um valor e apoie o trabalho da instituição."/><div className="fundraising-layout"><section className="fundraising-card"><div className="fundraising-banner"><HandHeart size={44}/><div><b>Uma atitude faz a diferença</b><span>Contribua com a Casa São Domingos Sávio</span></div></div><h2>Escolha o valor da sua contribuição</h2><p className="muted">Selecione uma das opções ou informe outro valor.</p><div className="amount-grid">{[10,20,30,50,100].map(v=><button key={v} className={amount===v&&!custom?'amount-choice active':'amount-choice'} onClick={()=>{setAmount(v);setCustom('')}}>{money(v)}</button>)}</div><label className="form-label">Outro valor (R$)<input type="number" min="1" value={custom} onChange={e=>setCustom(e.target.value)} placeholder="Digite um valor"/></label><label className="form-label">Nome completo<input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome"/></label><label className="form-label">E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@email.com"/></label><div className="donation-total"><span>Valor da contribuição</span><b>{money(Number.isFinite(value)?value:0)}</b></div><button className="btn btn-primary full" disabled={!Number.isFinite(value)||value<=0||!name.trim()||!/^\S+@\S+\.\S+$/.test(email.trim())} onClick={()=>{sessionStorage.setItem('participacao',JSON.stringify({tipo:'Contribuição',nome:'Vaquinha solidária',nomeParticipante:name.trim(),email:email.trim(),total:value,criadoEm:new Date().toISOString()}));navigate('/pagamento')}}>Continuar para pagamento <ChevronRight size={16}/></button></section><aside className="trust-card"><ShieldCheck size={30}/><h3>Contribua com confiança</h3><p>Sua contribuição apoia a continuidade das ações da Casa São Domingos Sávio.</p><div><CheckCircle2/> Processo demonstrativo e transparente</div><div><CheckCircle2/> Apoio voluntário</div><div><CheckCircle2/> Solidariedade que transforma</div><img src="/images/casa-sao-domingos-savio.png" alt="Casa São Domingos Sávio"/></aside></div></>}
export function BingoPage(){return <><PageHeading eyebrow="DIVERSÃO COM PROPÓSITO" title="Bingo beneficente" desc="Escolha uma sessão de bingo e participe dessa experiência solidária."/><div className="bingo-intro"><div><span className="eyebrow light">BINGO DA SOLIDARIEDADE</span><h2>Uma cartela, muitas possibilidades de ajudar.</h2><p>Participe do bingo beneficente da Casa São Domingos Sávio. Confira os detalhes da sessão e sua cartela.</p></div><Grid3X3 size={64}/></div><div className="bingo-session-grid"><article className="session-card"><div className="session-top"><span>SESSÃO BENEFICENTE</span><Grid3X3 size={25}/></div><h3>Bingo Solidário</h3><p>Uma sessão especial para reunir pessoas em apoio à instituição.</p><div className="session-details"><span><CalendarDays/> Data a confirmar</span><span><Users/> Vagas conforme disponibilidade</span></div><div className="session-price"><small>Valor da cartela</small><b>R$ 30,00</b></div><Link to="/bingo/sessao-solidaria" className="btn btn-primary full">Ver detalhes do bingo <ChevronRight size={16}/></Link></article><article className="session-info"><HandHeart size={34}/><h3>Participe e compartilhe</h3><p>Ao participar, você colabora com uma iniciativa que busca fortalecer o trabalho social da instituição.</p><Link to="/vaquinha" className="text-link">Conheça também a vaquinha <ChevronRight size={15}/></Link></article></div></>}
export function BingoDetailsPage(){const [chosen,setChosen]=useState<number[]>([]);const [name,setName]=useState('');const [email,setEmail]=useState('');const navigate=useNavigate();const nums=Array.from({length:25},(_,i)=>i+1);return <><Link to="/bingo" className="back-link"><ArrowLeft size={16}/> Voltar para bingo</Link><PageHeading eyebrow="DETALHES DO BINGO" title="Bingo Solidário" desc="Confira os detalhes da sessão e selecione sua cartela demonstrativa."/><div className="bingo-detail-layout"><section className="bingo-detail-card"><div className="bingo-detail-head"><div><span className="card-kicker">SESSÃO BENEFICENTE</span><h2>Cartela do Bingo</h2><p>Selecione os números da cartela para visualizar sua participação.</p></div><div className="bingo-badge"><Grid3X3 size={26}/></div></div><div className="bingo-board">{nums.map(n=><button key={n} className={chosen.includes(n)?'bingo-number chosen':'bingo-number'} onClick={()=>setChosen(v=>v.includes(n)?v.filter(x=>x!==n):[...v,n])}>{n}</button>)}</div><small className="muted">Toque nos números para marcar ou desmarcar.</small></section><aside className="selection-card"><h3>Resumo da participação</h3><div className="bingo-summary-row"><span>Cartela</span><b>R$ 30,00</b></div><div className="bingo-summary-row"><span>Números marcados</span><b>{chosen.length}</b></div><div className="bingo-summary-row"><span>Sessão</span><b>Solidária</b></div><label className="form-label">Nome completo<input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome" autoComplete="name"/></label><label className="form-label">E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="seuemail@email.com" autoComplete="email"/></label><button className="btn btn-primary full" disabled={!name.trim()||!/^\S+@\S+\.\S+$/.test(email.trim())} onClick={()=>{sessionStorage.setItem('participacao',JSON.stringify({tipo:'Bingo',nome:'Bingo Solidário',nomeParticipante:name.trim(),email:email.trim(),total:30,numeros:chosen,criadoEm:new Date().toISOString()}));navigate('/pagamento')}}>Continuar para pagamento <ChevronRight size={16}/></button><small className="demo-note">Datas, disponibilidade e participação oficial dependem de confirmação da instituição.</small></aside></div></>}
export function PaymentPage(){
 const saved=sessionStorage.getItem('participacao');
 let data:any=null;
 try{data=saved?JSON.parse(saved):null;}catch{data=null;}
 const valid=data&&typeof data==='object'&&Number.isFinite(Number(data.total))&&Number(data.total)>0;
 return <><PageHeading eyebrow="FINALIZAÇÃO" title="Pagamento" desc="Confira o resumo da sua participação e as orientações para concluir."/><div className="payment-layout"><section className="payment-summary"><div className="payment-heading"><CreditCard/><div><h2>Resumo do pedido</h2><p>Confira os dados antes de continuar.</p></div></div>{valid?<><div className="summary-line"><span>Tipo de participação</span><b>{String(data.tipo||'Participação')}</b></div><div className="summary-line"><span>Campanha</span><b>{String(data.nome||'')}</b></div>{data.nomeParticipante&&<div className="summary-line"><span>Participante</span><b>{String(data.nomeParticipante)}</b></div>}{data.email&&<div className="summary-line"><span>E-mail</span><b>{String(data.email)}</b></div>}{Array.isArray(data.numeros)&&data.numeros.length>0&&<div className="summary-line"><span>Números selecionados</span><b>{data.numeros.join(', ')}</b></div>}<div className="payment-total"><span>Valor total</span><b>{money(Number(data.total))}</b></div><div className="demo-note">Pedido demonstrativo criado em {data.criadoEm?new Date(data.criadoEm).toLocaleString('pt-BR'):'esta sessão'}.</div></>:<div className="empty-payment">Nenhuma participação válida foi selecionada. <Link to="/rifas">Escolher uma rifa</Link> ou <Link to="/vaquinha">fazer uma contribuição</Link>.</div>}<Link to="/inicio" className="back-home">Voltar ao início</Link></section><section className="pix-card"><div className="pix-title"><QrCode/><div><h2>Pagamento via Pix</h2><p>Área ilustrativa de pagamento</p></div></div><div className="qr-placeholder" aria-label="Ilustração de QR Code"><div className="qr-pattern"/></div><b className="pix-caption">QR Code demonstrativo</b><p>Este projeto ainda não está conectado a um provedor de pagamento. Este QR Code é apenas ilustrativo e não recebe pagamentos.</p><div className="security-note"><ShieldCheck size={18}/> Não informe dados bancários nesta demonstração.</div></section></div></>;
}
