// MK AI backend - deploy on Render/Railway/Fly. Keys stay in server env, never frontend.
import express from 'express';import cors from 'cors';
const app=express();app.use(cors());app.use(express.json({limit:'2mb'}));
app.get('/health',(q,s)=>s.json({ok:true,app:'MK AI'}));
app.post('/chat',async(q,s)=>{
 const key=process.env.OPENAI_API_KEY; if(!key)return s.status(503).json({error:'Backend AI key not set on server'});
 const msgs=q.body.messages||[{role:'user',content:q.body.message||''}];
 const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.MK_AI_MODEL||'gpt-4o-mini',messages:[{role:'system',content:'You are MK AI, MK own AI assistant. Short, natural, simple words. Honest. Ask permission before important actions.'},...msgs]})});
 const d=await r.json(); if(!r.ok)return s.status(r.status).json({error:d.error?.message||'AI error'});
 s.json({reply:d.choices[0].message.content});
});
app.listen(process.env.PORT||3000,()=>console.log('MK AI backend running'));
