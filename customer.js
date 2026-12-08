const getBtn=document.getElementById('getTokenBtn'), msg=document.getElementById('message');
const getPanel=document.getElementById('getPanel'), ticketPanel=document.getElementById('ticketPanel');
let myToken=null, queueListener=null;
function showTicket(token){myToken=String(token);getPanel.classList.add('hidden');ticketPanel.classList.remove('hidden');document.getElementById('myToken').textContent='#'+myToken;watchQueue();}
function watchQueue(){if(queueListener) queueRef.off('value',queueListener);queueListener=snap=>{const data=snap.val()||{}, tokens=data.tokens||{};const list=Object.values(tokens).sort((a,b)=>a.order-b.order);const mine=list.find(t=>String(t.number)===myToken);if(!mine){document.getElementById('ticketStatus').textContent='Token not found';return;}
const active=list.find(t=>t.status==='serving');const ahead=list.filter(t=>t.status==='waiting'&&t.order<mine.order).length+(active&&mine.status==='waiting'?1:0);
document.getElementById('ticketStatus').textContent=mine.status==='serving'?'It is your turn!':mine.status==='served'?'Served':mine.status==='skipped'?'Skipped':'Waiting';
document.getElementById('ahead').textContent=mine.status==='waiting'?ahead:0;
document.getElementById('wait').textContent=mine.status==='waiting'?'~'+(ahead*5)+' min':'—';
document.getElementById('ticketNote').textContent=mine.status==='serving'?'Please proceed to the service desk.':'Wait estimates are approximate (assumes about 5 minutes per person).';};
queueRef.on('value',queueListener);}
getBtn.onclick=async()=>{getBtn.disabled=true;msg.textContent='Creating your token…';try{const counterRef=queueRef.child('counter');const result=await counterRef.transaction(v=>(Number(v)||0)+1);const number=result.snapshot.val();const order=Date.now();await queueRef.child('tokens/'+number).set({number,order,status:'waiting',createdAt:Date.now()});showTicket(number);msg.textContent='';}catch(e){msg.textContent='Could not create token. Check your internet connection and Firebase setup.';getBtn.disabled=false;console.error(e);}};
document.getElementById('newTokenBtn').onclick=()=>{ticketPanel.classList.add('hidden');getPanel.classList.remove('hidden');getBtn.disabled=false;msg.textContent='You already have a token. Only get another if staff asks you to.';};
