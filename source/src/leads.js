const endpoint = 'https://ruslan-construction-crm.vercel.app/api/leads'
export const successMessage = 'Спасибо! Ваша заявка принята. Наш менеджер свяжется с вами'

export function astanaNow() {
  return new Date(Date.now()+5*3600000).toISOString().slice(0,16)
}
export function astanaMonth() {
  const [year,month] = astanaNow().split('-')
  return new Date(Number(year),Number(month)-1,1)
}
export function dateKey(year,month,day) {
  return new Date(Date.UTC(year,month,day)).toISOString().slice(0,10)
}
export async function sendLead(form) {
  const {name,phone,project,comment,requestId,website,preferred,service} = form
  const digits=phone.replace(/\D/g,'')
  if (!/^[78]?[67]\d{9}$/.test(digits)) throw new Error('Введите казахстанский номер в формате +7 700 000 00 00')
  const schedule=preferred ? {service:'callback',preferred} :
    {service,date:dateKey(form.dateYear,form.dateMonth,form.date),time:form.time}
  const response=await fetch(endpoint,{
    method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({requestId,name,phone,comment,project,website,...schedule}),
    signal:AbortSignal.timeout(25000)
  })
  if(response.status===429) throw new Error('Слишком много заявок. Попробуйте позже.')
  if(response.status===400) throw new Error('Проверьте имя, телефон и выбранное время.')
  if(response.status!==201 || !(await response.json()).accepted)throw new Error('Не удалось отправить заявку. Повторите попытку.')
}
