import { sendLead, successMessage, astanaNow, astanaMonth, dateKey } from './leads.js'
import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, ChevronLeft, ChevronRight, Clock3, Headphones, MapPin, Menu, MoveUpRight, Phone, ShieldCheck, Sparkles, X, Star } from 'lucide-react'

const services = [
  { id: 'consult', number: '01', title: 'Консультация по выбору квартиры', text: 'Подберём планировку и этаж под ваш образ жизни и бюджет.', price: 'Бесплатно', duration: '30 минут', image: 'photo-1600607687939-ce8a6c25118c', tag: 'Для покупателей' },
  { id: 'tour', number: '02', title: 'Экскурсия по жилому комплексу', text: 'Покажем ход строительства, двор, планировки и инфраструктуру.', price: 'Бесплатно', duration: '1 час', image: 'photo-1600585154340-be6161a56a0c', tag: 'Популярное' },
  { id: 'mortgage', number: '03', title: 'Подбор ипотечной программы', text: 'Разберём варианты финансирования и рассчитаем комфортный платёж.', price: 'Бесплатно', duration: '45 минут', image: 'photo-1600566753086-00f18fb6b3ea', tag: 'Финансовый разбор' },
]

const projects = [
  { title: 'ЖК Astana City', meta: '9 этажей · Комфорт-класс', image: 'photo-1545324418-cc1a3fa10c00', status: 'Строится' },
  { title: 'Северный парк', meta: 'Комфорт-класс · сдача 2027', image: 'photo-1600607687920-4e2a09cf159d', status: 'В продаже' },
  { title: 'Резиденция на холме', meta: 'Бизнес-класс · сдача 2026', image: 'photo-1600210492486-724fe5c67fb0', status: 'Строим' },
  { title: 'Квартал у реки', meta: 'Комфорт-класс · сдан', image: 'photo-1600566753190-17f0baa2a6c3', status: 'Ключи у жителей' },
]

const galleryPhotos = [
  { title: 'Фасад жилого комплекса', label: 'АРХИТЕКТУРНАЯ КОНЦЕПЦИЯ', image: 'photo-1545324418-cc1a3fa10c00', position: 'center' },
  { title: 'Входная группа и лобби', label: 'ПРОСТРАНСТВО ВСТРЕЧ', image: 'photo-1600607687939-ce8a6c25118c', position: 'center' },
  { title: 'Современная городская архитектура', label: 'ВНЕШНИЙ ВИД', image: 'photo-1486406146926-c627a92ad1ab', position: 'center' },
  { title: 'Светлый холл дома', label: 'ДИЗАЙН ПОДЪЕЗДА', image: 'photo-1600210492486-724fe5c67fb0', position: 'center' },
  { title: 'Дом и благоустроенная территория', label: 'СРЕДА ASTANA CITY', image: 'photo-1600585154340-be6161a56a0c', position: 'center' },
  { title: 'Детали современной архитектуры', label: 'АРХИТЕКТУРНЫЕ ДЕТАЛИ', image: 'photo-1511818966892-d7d671e672a2', position: 'center' },
  { title: 'Уютное пространство для жителей', label: 'ОБЩИЕ ЗОНЫ', image: 'photo-1600566753086-00f18fb6b3ea', position: 'center' },
  { title: 'Архитектура жилого квартала', label: 'ОБРАЗ ПРОЕКТА', image: 'photo-1460317442991-0ec209397118', position: 'center' },
]

const floorPlans = [
  { id: 'one', label: '1-комнатная', area: 42, rooms: [
    { name: 'Кухня-гостиная', area: 20, x: 40, y: 35, width: 250, height: 130 },
    { name: 'Спальня', area: 12, x: 290, y: 35, width: 170, height: 130 },
    { name: 'Прихожая', area: 5, x: 40, y: 165, width: 150, height: 100 },
    { name: 'Санузел', area: 5, x: 190, y: 165, width: 270, height: 100 },
  ] },
  { id: 'two', label: '2-комнатная', area: 67, rooms: [
    { name: 'Кухня-гостиная', area: 25, x: 40, y: 35, width: 240, height: 130 },
    { name: 'Спальня 1', area: 14, x: 280, y: 35, width: 180, height: 130 },
    { name: 'Спальня 2', area: 13, x: 40, y: 165, width: 190, height: 100 },
    { name: 'Прихожая', area: 10, x: 230, y: 165, width: 115, height: 100 },
    { name: 'Санузел', area: 5, x: 345, y: 165, width: 115, height: 100 },
  ] },
  { id: 'three', label: '3-комнатная', area: 89, rooms: [
    { name: 'Кухня-гостиная', area: 29, x: 40, y: 35, width: 280, height: 130 },
    { name: 'Спальня 1', area: 16, x: 320, y: 35, width: 140, height: 110 },
    { name: 'Спальня 2', area: 14, x: 320, y: 145, width: 140, height: 120 },
    { name: 'Спальня 3', area: 13, x: 40, y: 165, width: 120, height: 100 },
    { name: 'Прихожая', area: 10, x: 160, y: 165, width: 80, height: 100 },
    { name: 'Санузел', area: 7, x: 240, y: 165, width: 80, height: 100 },
  ] },
]

const reviews = [
  { name: 'Алия С.', date: 'Покупательница квартиры', text: 'Понравилось, что всё объяснили спокойно и без давления. На экскурсии увидели настоящий ход строительства и сразу выбрали планировку.', initials: 'АС' },
  { name: 'Марат и Дина', date: 'Жители «Северного парка»', text: 'Двор получился именно таким, каким его показывали в проекте: зелёным, тихим и безопасным для детей. Очень рады переезду.', initials: 'МД' },
  { name: 'Ерлан К.', date: 'Покупатель квартиры', text: 'Помогли сравнить ипотечные варианты и подобрать квартиру с хорошим видом. Весь путь от встречи до договора был понятным.', initials: 'ЕК' },
]

const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function FloorPlanDrawing({ plan, className = 'floorplan-drawing' }) {
  return <svg className={className} viewBox="0 0 500 300" role="img" aria-label={`Схема планировки: ${plan.label}, ${plan.area} квадратных метров`}>
    <rect className="floorplan-outline" x="37" y="32" width="426" height="236" rx="2" />
    {plan.rooms.map((room) => <g className="floorplan-room" key={room.name}>
      <rect x={room.x} y={room.y} width={room.width} height={room.height} />
      <text className="room-name" x={room.x + room.width / 2} y={room.y + room.height / 2 - 3}>{room.name}</text>
      <text className="room-area" x={room.x + room.width / 2} y={room.y + room.height / 2 + 16}>{room.area} м²</text>
    </g>)}
    <path className="plan-window" d="M80 35h74 M352 35h54 M40 205v36 M426 265h25" />
    <path className="plan-door" d="M190 226a36 36 0 0 1 36 36 M190 226v36h36" />
    <text className="plan-compass" x="450" y="22">N ↑</text>
  </svg>
}

function LeadFields({form,update}) {
  return <>
    <label>Жилой комплекс<select value={form.project} onChange={e=>update({...form,project:e.target.value})}>
      {projects.map(item=><option key={item.title}>{item.title}</option>)}
    </select></label>
    <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update({...form,website:e.target.value})}/>
  </>
}

function App() {
  const [sending,setSending]=useState(false)
  const [problem,setProblem]=useState('')
  const extraFields=(project=projects[0].title)=>({requestId:crypto.randomUUID(),project,website:'',comment:''})
  async function submit(form,update){
    if(sending)return
    setSending(true)
    setProblem('')
    try {
      await sendLead(form)
      update(current=>current.requestId===form.requestId?{...current,done:true}:current)
    } catch(error) {
      setProblem(error.name==='Error'?error.message:'Не удалось отправить заявку. Проверьте соединение и повторите попытку.')
    } finally { setSending(false) }
  }
  const [bookingOpen, setBookingOpen] = useState(false)
  const [booking, setBooking] = useState({ step: 1, service: '', date: null, time: '', name: '', phone: '', comment: '', done: false })
  const [callbackOpen, setCallbackOpen] = useState(false)
  const [callback, setCallback] = useState({ name: '', phone: '', preferred: 'В ближайшее время', done: false })
  const [month, setMonth] = useState(astanaMonth)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [selectedPlan, setSelectedPlan] = useState('one')
  const [planOpen, setPlanOpen] = useState(false)
  const [galleryPhoto, setGalleryPhoto] = useState(null)

  useEffect(() => {
    if (!planOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setPlanOpen(false)
        document.body.classList.remove('modal-open')
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [planOpen])

  useEffect(() => {
    if (!galleryPhoto) return undefined
    const navigateGallery = (event) => {
      if (event.key === 'Escape') setGalleryPhoto(null)
      if (event.key === 'ArrowRight') setGalleryPhoto((current) => galleryPhotos[(galleryPhotos.indexOf(current) + 1) % galleryPhotos.length])
      if (event.key === 'ArrowLeft') setGalleryPhoto((current) => galleryPhotos[(galleryPhotos.indexOf(current) - 1 + galleryPhotos.length) % galleryPhotos.length])
    }
    window.addEventListener('keydown', navigateGallery)
    return () => window.removeEventListener('keydown', navigateGallery)
  }, [galleryPhoto])

  const moveGallery = (direction) => {
    setGalleryPhoto((current) => {
      const currentIndex = galleryPhotos.indexOf(current)
      return galleryPhotos[(currentIndex + direction + galleryPhotos.length) % galleryPhotos.length]
    })
  }

  const openBooking = (service = '',project=projects[0].title) => {
    setProblem(''); setMonth(astanaMonth()); setMobileOpen(false)
    setBooking({ ...extraFields(project), step: service ? 2 : 1, service, date: null, time: '', name: '', phone: '', comment: '', done: false })
    setBookingOpen(true)
    document.body.classList.add('modal-open')
  }
  const closeBooking = () => { if(sending)return; setBookingOpen(false); document.body.classList.remove('modal-open') }
  const openCallback = () => { setProblem(''); setCallback({ ...extraFields(), name: '', phone: '', preferred: 'В ближайшее время', done: false }); setCallbackOpen(true); document.body.classList.add('modal-open') }
  const closeCallback = () => { if(sending)return; setCallbackOpen(false); document.body.classList.remove('modal-open') }
  const submitCallback = (event) => {
    event.preventDefault()
    if (!callback.name.trim() || !/^\+?[\d\s()\-]{10,}$/.test(callback.phone)) return notify('Укажите имя и корректный номер телефона')
    submit(callback,setCallback)
  }
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 3200) }
  const selectedService = services.find((service) => service.id === booking.service)
  const activePlan = floorPlans.find((plan) => plan.id === selectedPlan)
  const planPrice = new Intl.NumberFormat('ru-KZ').format(activePlan.area * 550000)

  const days = useMemo(() => {
    const year = month.getFullYear(), m = month.getMonth()
    const firstDay = (new Date(year, m, 1).getDay() + 6) % 7
    const count = new Date(year, m + 1, 0).getDate()
    const cells = Array(firstDay).fill(null)
    for (let day = 1; day <= count; day += 1) cells.push(day)
    return cells
  }, [month])
  const now = astanaNow()
  const today = new Date(now.slice(0,10)+'T00:00:00')
  const selectedDate = booking.date
  const monthLabel = month.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
  const timeSlots = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30']
  const occupied = selectedDate ? timeSlots.filter(slot=>dateKey(booking.dateYear,booking.dateMonth,selectedDate)+'T'+slot<=now) : []
  const moveMonth = offset=>{
    setMonth(new Date(month.getFullYear(),month.getMonth()+offset,1))
    setBooking(b=>({...b,date:null,time:''}))
  }

  const nextStep = () => {
    if (booking.step === 1 && !booking.service) return notify('Выберите тип встречи')
    if (booking.step === 2 && (!booking.date || !booking.time)) return notify('Выберите удобные дату и время')
    if (booking.step === 3 && (!booking.name.trim() || !/^\+?[\d\s()\-]{10,}$/.test(booking.phone))) return notify('Укажите имя и корректный номер телефона')
    if (booking.step < 3) setBooking((b) => ({ ...b, step: b.step + 1 }))
    else submit(booking,setBooking)
  }
  const goTo = (id) => { setMobileOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const nav = [{ label: 'Astana City', id: 'astana-city' }, { label: 'Галерея', id: 'gallery' }, { label: 'Проекты', id: 'projects' }, { label: 'О компании', id: 'about' }, { label: 'Как купить', id: 'services' }, { label: 'Отзывы', id: 'reviews' }]

  return <>
    <header className="header">
      <a className="brand" href="#top" aria-label="Ruslan Construction, на главную"><span className="brand-mark"><Building2 size={19} strokeWidth={1.7} /></span><span className="brand-type">RUSLAN <b>CONSTRUCTION</b></span></a>
      <nav className={`nav ${mobileOpen ? 'nav-open' : ''}`}>{nav.map((item) => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}<button className="mobile-book" onClick={() => openBooking()}>Записаться <ArrowUpRight size={16} /></button><button className="mobile-callback" onClick={() => { setMobileOpen(false); openCallback() }}>Заказать звонок <Phone size={15} /></button></nav>
      <div className="header-contact"><a href="tel:+77172558844">+7 (7172) 55-88-44</a><span>Отдел продаж · Астана</span></div>
      <button className="header-cta" onClick={openCallback}>Заказать звонок <Phone size={15} /></button>
      <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}>{mobileOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-image" style={{ backgroundImage: `url(${photo('photo-1600607687939-ce8a6c25118c', 2000)})` }} />
        <div className="hero-shade" />
        <div className="hero-content"><div className="eyebrow light"><span className="eyebrow-line" /> СТРОИМ С 2012 ГОДА <span className="eyebrow-dot" /></div>
          <h1>Дома, в которых<br />хочется <em>жить.</em></h1><p className="hero-copy">Создаём современные жилые пространства,<br className="desktop-only" /> где продумана каждая деталь.</p>
          <div className="hero-actions"><button className="btn btn-accent" onClick={() => openBooking()}>Записаться на экскурсию <ArrowUpRight size={18} /></button><button className="btn btn-callback-hero" onClick={openCallback}><Phone size={17} /> Заказать звонок</button><button className="btn btn-play" onClick={() => goTo('about')}><span className="play-icon"><ArrowDown size={16} /></span> Узнать о нас</button></div>
          <div className="hero-note hero-note-mobile"><span className="note-icon"><ShieldCheck size={19} /></span><span><b>Сдаём в срок</b><small>Прозрачно на каждом этапе</small></span></div>
        </div>
        <div className="hero-bottom"><span><MapPin size={15} /> Астана, Казахстан</span><span>ЖИЛАЯ НЕДВИЖИМОСТЬ <b>·</b> АРХИТЕКТУРА <b>·</b> КОМФОРТ</span><span>01 — 03</span></div>
        <div className="hero-note"><span className="note-icon"><ShieldCheck size={19} /></span><span><b>Сдаём в срок</b><small>Прозрачно на каждом этапе</small></span></div>
      </section>

      <section className="trust-strip"><div><strong>12<span>+</span></strong><small>лет создаём<br />городскую среду</small></div><div><strong>18</strong><small>жилых проектов<br />в портфолио</small></div><div><strong>4 800<span>+</span></strong><small>семей уже<br />дома</small></div><div><strong>100<span>%</span></strong><small>проектов сданы<br />в срок</small></div><p>Надёжность<br />в каждом метре <ArrowDown size={16} /></p></section>

      <section className="astana-section" id="astana-city">
        <div className="astana-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> НОВЫЙ ЖИЛОЙ КОМПЛЕКС</div><h2>Знакомьтесь,<br /><em>Astana City.</em></h2></div><span className="construction-badge"><i /> СТРОИТСЯ · КОМФОРТ-КЛАСС</span></div>
        <div className="astana-layout">
          <div className="astana-visuals">
            <div className="astana-facade" style={{ backgroundImage: `url(${photo('photo-1486406146926-c627a92ad1ab', 1400)})` }}><span className="visual-label">АРХИТЕКТУРА ASTANA CITY</span><span className="visual-index">01 / 02</span></div>
            <div className="astana-lobby" style={{ backgroundImage: `url(${photo('photo-1600607687939-ce8a6c25118c', 900)})` }}><span>Светлые входные группы<br />и уютное лобби</span><ArrowUpRight size={18} /></div>
            <div className="astana-features"><span><Check size={14} /> Безбарьерный вход</span><span><Check size={14} /> Место для колясок</span><span><Check size={14} /> Лифты и отделка холла</span></div>
          </div>
          <div className="apartment-picker"><div className="picker-top"><span className="eyebrow"><span className="eyebrow-line" /> ВЫБЕРИТЕ ПЛАНИРОВКУ</span><p>Комнаты для вашего ритма жизни.</p></div>
            <div className="plan-tabs" role="tablist" aria-label="Количество комнат">{floorPlans.map((plan) => <button key={plan.id} role="tab" aria-selected={selectedPlan === plan.id} className={selectedPlan === plan.id ? 'active' : ''} onClick={() => setSelectedPlan(plan.id)}>{plan.label}</button>)}</div>
            <div className="plan-summary"><div><b>{activePlan.area} <small>м²</small></b><span>площадь квартиры</span></div><div className="plan-price"><b>{planPrice} <small>₸</small></b><span>ориентировочная стоимость</span></div></div>
            <button type="button" className="floorplan-trigger" onClick={() => { setPlanOpen(true); document.body.classList.add('modal-open') }} aria-label={`Увеличить схему: ${activePlan.label}`}>
              <FloorPlanDrawing plan={activePlan} />
              <span className="floorplan-zoom-hint"><MoveUpRight size={14} /> Нажмите, чтобы увеличить</span>
            </button>
            <div className="price-note">Цена — <b>550 000 ₸ за м²</b>. Итоговая стоимость зависит от выбранной квартиры.</div>
            <button className="btn btn-dark plan-cta" onClick={() => openBooking('tour')}>Записаться на просмотр <ArrowUpRight size={17} /></button>
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="gallery"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line" /> ПРОСТРАНСТВО ASTANA CITY</div><h2>Дом начинается<br /><em>с деталей.</em></h2></div><p className="section-intro">Посмотрите на архитектурную концепцию, фасады и уютные входные группы будущего комплекса.</p></div><div className="gallery-grid">{galleryPhotos.map((item, index) => <button type="button" className={`gallery-card gallery-card-${index + 1}`} key={item.title} onClick={() => setGalleryPhoto(item)} aria-label={`Открыть фото: ${item.title}`}><img src={photo(item.image, 1100)} alt={item.title} loading="lazy" /><span className="gallery-shade" /><span className="gallery-label">{item.label}</span><span className="gallery-caption">{item.title}<ArrowUpRight size={17} /></span></button>)}</div><p className="gallery-note">Изображения представлены для демонстрации архитектурной концепции и атмосферы жилого комплекса.</p></section>

      <section className="section projects-section" id="projects"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line" /> НАШИ ПРОЕКТЫ</div><h2>Место для вашей<br /><em>новой истории.</em></h2></div><a className="text-link" href="#services">Выбрать квартиру <ArrowUpRight size={17} /></a></div>
        <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title} onClick={() => openBooking('tour',project.title)}><div className="project-photo" style={{ backgroundImage: `url(${photo(project.image, 1000)})` }} /><span className="project-status"><span />{project.status}</span><div className="project-arrow"><ArrowUpRight size={20} /></div><div className="project-caption"><div><h3>{project.title}</h3><p>{project.meta}</p></div><span className="project-number">0{index + 1}</span></div></article>)}</div>
      </section>

      <section className="statement" id="about"><div className="statement-image" style={{ backgroundImage: `url(${photo('photo-1600566753086-00f18fb6b3ea', 1200)})` }}><span className="image-caption">АРХИТЕКТУРА, КОТОРАЯ ОСТАЁТСЯ АКТУАЛЬНОЙ</span></div><div className="statement-copy"><div className="eyebrow"><span className="eyebrow-line" /> О КОМПАНИИ</div><h2>Не просто строим.<br />Создаём <em>среду.</em></h2><p>Ruslan Construction — команда, которая превращает квадратные метры в место силы. Мы проектируем дома так, чтобы за дверью квартиры начиналась жизнь: зелёный двор, соседское сообщество, нужные места рядом.</p><p>В каждом проекте соединяем современную архитектуру, качественные материалы и ответственное отношение к срокам.</p><button className="text-link" onClick={() => openBooking('consult')}>Познакомиться с командой <ArrowUpRight size={17} /></button><div className="signature">RC<span> · СТРОИМ С УВАЖЕНИЕМ К ВАШЕМУ БУДУЩЕМУ</span></div></div></section>

      <section className="values"><div className="values-title"><div className="eyebrow light"><span className="eyebrow-line" /> НАШ ПОДХОД</div><h2>Качество —<br />это <em>забота.</em></h2><p>О людях, городе и каждом дне, который вы проведёте дома.</p></div><div className="value-items"><article><span>01</span><ShieldCheck /><h3>Надёжность</h3><p>Следуем графику строительства и открыто показываем каждый этап.</p></article><article><span>02</span><Sparkles /><h3>Продуманность</h3><p>Планировки, свет и инфраструктура для настоящего повседневного комфорта.</p></article><article><span>03</span><Headphones /><h3>Забота</h3><p>Личный менеджер рядом от первого вопроса до получения ключей.</p></article></div></section>

      <section className="section services-section" id="services"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line" /> СЛЕДУЮЩИЙ ШАГ</div><h2>Начните с <em>встречи.</em></h2></div><p className="section-intro">Никаких обязательств — только полезный разговор о вашем будущем доме.</p></div><div className="service-grid">{services.map((service) => <article className="service-card" key={service.id}><div className="service-image" style={{ backgroundImage: `url(${photo(service.image, 800)})` }}><span>{service.tag}</span><b>{service.number}</b></div><div className="service-content"><h3>{service.title}</h3><p>{service.text}</p><div className="service-meta"><span><Clock3 size={14} />{service.duration}</span><strong>{service.price}</strong></div><button className="service-action" onClick={() => openBooking(service.id)}>Выбрать время <ArrowUpRight size={16} /></button></div></article>)}</div></section>

      <section className="testimonial" id="reviews"><div className="testimonial-heading"><div className="eyebrow light"><span className="eyebrow-line" /> ГОВОРЯТ ЖИТЕЛИ</div><h2>Лучше всего<br />о нас расскажут <em>они.</em></h2><div className="review-controls"><button aria-label="Предыдущий отзыв" onClick={() => notify('Вы смотрите все отзывы жителей')}><ArrowLeft /></button><button aria-label="Следующий отзыв" onClick={() => notify('Вы смотрите все отзывы жителей')}><ArrowRight /></button></div></div><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.name}><div className="stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div><p>«{review.text}»</p><div className="review-author"><span>{review.initials}</span><div><b>{review.name}</b><small>{review.date}</small></div></div></article>)}</div></section>

      <section className="contact-cta"><div><div className="eyebrow"><span className="eyebrow-line" /> ВАШ НОВЫЙ АДРЕС НАЧИНАЕТСЯ ЗДЕСЬ</div><h2>Давайте найдём<br /><em>ваш дом.</em></h2></div><div><p>Расскажем о проектах, покажем варианты<br className="desktop-only" /> и ответим на ваши вопросы.</p><div className="contact-actions"><button className="btn btn-dark" onClick={() => openBooking()}>Записаться на встречу <ArrowUpRight size={18} /></button><button className="contact-callback" onClick={openCallback}>Заказать звонок <Phone size={15} /></button></div></div><span className="cta-scribble">RC</span></section>
    </main>

    <footer className="footer" id="contacts"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#top"><span className="brand-mark"><Building2 size={19} /></span><span className="brand-type">RUSLAN <b>CONSTRUCTION</b></span></a><p>Создаём пространства,<br />в которых начинается жизнь.</p></div><div className="footer-col"><span className="footer-label">НАВИГАЦИЯ</span>{nav.map((item) => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}</div><div className="footer-col"><span className="footer-label">ОТДЕЛ ПРОДАЖ · АСТАНА</span><a href="tel:+77172558844">+7 (7172) 55-88-44</a><a href="mailto:hello@ruslanconstruction.kz">hello@ruslanconstruction.kz</a><span>г. Астана, пр. Мәңгілік Ел, 55/19<br />Офис продаж Astana City</span><button className="footer-callback" onClick={openCallback}>Заказать звонок <Phone size={14} /></button></div><div className="footer-col"><span className="footer-label">МЫ НА СВЯЗИ</span><span>Ежедневно, 09:00–19:00</span><a className="whatsapp" href="https://wa.me/77172558844" target="_blank" rel="noreferrer">Написать в WhatsApp <ArrowUpRight size={14} /></a><div className="socials"><a href="https://instagram.com" aria-label="Instagram">ig</a><a href="https://t.me" aria-label="Telegram">tg</a></div></div></div><div className="footer-bottom"><span>© 2026 Ruslan Construction</span><span>Создаём надолго. Строим с уважением.</span><a href="#top">Наверх ↑</a></div></footer>

    {galleryPhoto && <div className="gallery-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setGalleryPhoto(null) }}><section className="gallery-lightbox-content" role="dialog" aria-modal="true" aria-label={galleryPhoto.title}><span className="gallery-lightbox-count">{String(galleryPhotos.indexOf(galleryPhoto) + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}</span><button className="gallery-lightbox-close" onClick={() => setGalleryPhoto(null)} aria-label="Закрыть фото"><X size={23} /></button><button className="gallery-lightbox-arrow gallery-lightbox-prev" onClick={() => moveGallery(-1)} aria-label="Предыдущее фото"><ChevronLeft size={26} /></button><img src={photo(galleryPhoto.image, 2000)} alt={galleryPhoto.title} /><button className="gallery-lightbox-arrow gallery-lightbox-next" onClick={() => moveGallery(1)} aria-label="Следующее фото"><ChevronRight size={26} /></button><div className="gallery-lightbox-caption"><span>{galleryPhoto.label}</span><b>{galleryPhoto.title}</b></div></section></div>}
    {planOpen && <div className="plan-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) { setPlanOpen(false); document.body.classList.remove('modal-open') } }}><section className="plan-modal" role="dialog" aria-modal="true" aria-labelledby="plan-modal-title"><button type="button" className="plan-modal-close" autoFocus onClick={() => { setPlanOpen(false); document.body.classList.remove('modal-open') }} aria-label="Закрыть схему"><X size={21} /></button><div className="plan-modal-heading"><span className="eyebrow"><span className="eyebrow-line" /> ПЛАНИРОВКА ASTANA CITY</span><h2 id="plan-modal-title">{activePlan.label} <em>· {activePlan.area} м²</em></h2><p>Нажмите на кнопку закрытия или вне схемы, чтобы вернуться к выбору квартир.</p></div><div className="plan-modal-drawing"><FloorPlanDrawing plan={activePlan} className="floorplan-expanded" /></div><div className="plan-modal-details"><span>Цена за квадратный метр <b>550 000 ₸</b></span><span>Ориентировочная стоимость <b>{planPrice} ₸</b></span></div></section></div>}
    {bookingOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeBooking() }}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title"><button className="modal-close" onClick={closeBooking} aria-label="Закрыть"><X /></button>{!booking.done ? <><div className="booking-top"><span className="eyebrow"><span className="eyebrow-line" /> ВСТРЕЧА С RUSLAN CONSTRUCTION</span><h2 id="booking-title">{booking.step === 1 ? 'С чего начнём?' : booking.step === 2 ? 'Выберите время.' : 'Как к вам обращаться?'}</h2><p>{booking.step === 1 ? 'Выберите формат, который подходит именно вам.' : booking.step === 2 ? 'Покажем варианты в удобный для вас день.' : 'Оставьте контакты — менеджер подтвердит встречу.'}</p><div className="stepper">{['Формат', 'Время', 'Контакты'].map((label, i) => <div className={`stepper-item ${booking.step >= i + 1 ? 'active' : ''}`} key={label}><span>{booking.step > i + 1 ? <Check size={13} /> : `0${i + 1}`}</span>{label}</div>)}</div></div>
        <div className="booking-body">{booking.step === 1 && <div className="booking-services">{services.map((service) => <button className={`booking-service ${booking.service === service.id ? 'chosen' : ''}`} key={service.id} onClick={() => setBooking((b) => ({ ...b, service: service.id }))}><span><b>{service.title}</b><small>{service.duration} · {service.price}</small></span><span className="radio-dot" /></button>)}</div>}
          {booking.step === 2 && <div className="calendar-layout"><div className="calendar"><div className="calendar-head"><b>{monthLabel}</b><div><button onClick={() => moveMonth(-1)} aria-label="Предыдущий месяц"><ChevronLeft /></button><button onClick={() => moveMonth(1)} aria-label="Следующий месяц"><ChevronRight /></button></div></div><div className="calendar-days">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d) => <span key={d}>{d}</span>)}{days.map((day, i) => { const date = day ? new Date(month.getFullYear(), month.getMonth(), day) : null; const disabled = !day || date < today || date.getDay() === 0; return <button key={`${day}-${i}`} disabled={disabled} className={`${booking.date === day && booking.dateMonth === month.getMonth() && booking.dateYear === month.getFullYear() ? 'selected' : ''} ${day && date.getTime() === today.getTime() ? 'today' : ''}`} onClick={() => { setBooking((b) => ({ ...b, date: day, dateMonth: month.getMonth(), dateYear: month.getFullYear(), time: '' })) }}>{day}</button> })}</div><small className="calendar-note">Воскресенье — выходной</small></div><div className="times"><b>Доступное время</b><span>{selectedDate ? new Date(month.getFullYear(), month.getMonth(), selectedDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : 'Сначала выберите дату'}</span><div className="time-slots">{timeSlots.map((time) => <button key={time} disabled={!selectedDate || occupied.includes(time)} className={booking.time === time ? 'selected' : ''} onClick={() => setBooking((b) => ({ ...b, time }))}>{time}</button>)}</div><small><i /> свободно <i className="busy-dot" /> занято</small></div></div>}
          {booking.step === 3 && <div className="client-form"><label>Ваше имя<input maxLength={90} autoFocus value={booking.name} onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))} placeholder="Например, Алия" /></label><label>Номер телефона<input maxLength={24} type="tel" value={booking.phone} onChange={(e) => setBooking((b) => ({ ...b, phone: e.target.value }))} placeholder="+7 (___) ___-__-__" /></label><LeadFields form={booking} update={setBooking}/><label>Комментарий <span>необязательно</span><textarea maxLength={1000} value={booking.comment} onChange={(e) => setBooking((b) => ({ ...b, comment: e.target.value }))} placeholder="Например, интересует двухкомнатная квартира" rows="3" /></label><div className="booking-summary"><Check size={17} /><span><b>{selectedService?.title}</b><small>{new Date(booking.dateYear,booking.dateMonth,booking.date).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})} · {booking.time}</small></span></div></div>}
        {problem&&<p className="callback-demo-note" role="alert">{problem}</p>}</div><div className="booking-footer">{booking.step > 1 && <button className="back-button" disabled={sending} onClick={() => setBooking((b) => ({ ...b, step: b.step - 1 }))}><ArrowLeft size={16} /> Назад</button>}<button className="btn btn-dark" disabled={sending} onClick={nextStep}>{sending?"Отправляем…":booking.step === 3 ? 'Подтвердить встречу' : 'Продолжить'} <ArrowRight size={17} /></button></div></> : <div className="success-state"><span className="success-icon"><Check size={27} /></span><div className="eyebrow"><span className="eyebrow-line" /> ЗАЯВКА ПРИНЯТА</div><div role="status"><h2>{successMessage.split("! ")[0]}!</h2> <p>{successMessage.split("! ")[1]}</p></div><div className="success-details"><span>{selectedService?.title}</span><b>{new Date(booking.dateYear, booking.dateMonth, booking.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })} · {booking.time}</b><span>{booking.name} · {booking.phone}</span></div><button className="btn btn-dark" onClick={closeBooking}>Вернуться на сайт <ArrowRight size={17} /></button></div>}</section></div>}
    {callbackOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeCallback() }}><section className="booking-modal callback-modal" role="dialog" aria-modal="true" aria-labelledby="callback-title"><button className="modal-close" onClick={closeCallback} aria-label="Закрыть"><X /></button>{!callback.done ? <><div className="booking-top"><span className="eyebrow"><span className="eyebrow-line" /> ОТДЕЛ ПРОДАЖ · АСТАНА</span><h2 id="callback-title">Заказать звонок.</h2><p>Оставьте номер — менеджер Astana City свяжется с вами.</p></div><form onSubmit={submitCallback}><div className="booking-body client-form"><label>Ваше имя<input maxLength={90} autoFocus value={callback.name} onChange={(event) => setCallback((value) => ({ ...value, name: event.target.value }))} placeholder="Например, Алия" /></label><label>Номер телефона<input maxLength={24} type="tel" value={callback.phone} onChange={(event) => setCallback((value) => ({ ...value, phone: event.target.value }))} placeholder="+7 (___) ___-__-__" /></label><label>Когда удобно позвонить?<select value={callback.preferred} onChange={(event) => setCallback((value) => ({ ...value, preferred: event.target.value }))}><option>В ближайшее время</option><option>Сегодня, 09:00–13:00</option><option>Сегодня, 13:00–19:00</option><option>Завтра, 09:00–13:00</option><option>Завтра, 13:00–19:00</option></select></label><LeadFields form={callback} update={setCallback}/><label>Комментарий <span>необязательно</span><textarea rows="2" maxLength={1000} value={callback.comment} onChange={e=>setCallback({...callback,comment:e.target.value})}/></label>{problem&&<p className="callback-demo-note" role="alert">{problem}</p>}</div><div className="booking-footer"><button className="btn btn-dark" type="submit" disabled={sending}>{sending?"Отправляем…":"Заказать звонок"} <Phone size={16} /></button></div></form></> : <div className="success-state"><span className="success-icon"><Check size={27} /></span><div className="eyebrow"><span className="eyebrow-line" /> ЗАЯВКА ПРИНЯТА</div><div role="status"><h2>{successMessage.split("! ")[0]}!</h2> <p>{successMessage.split("! ")[1]}</p></div><div className="callback-success-note">{callback.preferred}</div><button className="btn btn-dark" onClick={closeCallback}>Вернуться на сайт <ArrowRight size={17} /></button></div>}</section></div>}
    {toast && <div className="toast"><span><Check size={16} /></span>{toast}</div>}
  </>
}

export default App
