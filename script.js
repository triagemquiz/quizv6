const perguntas = Array.from({length:30},(_,i)=>`Pergunta ${i+1} sobre comportamento infantil`);
const quiz=document.getElementById("quiz");
perguntas.forEach((p,i)=>{
 quiz.innerHTML+=`<p>${p}</p>
 <select id="q${i}">
 <option value="0">Nunca</option>
 <option value="1">Raramente</option>
 <option value="2">Às vezes</option>
 <option value="3">Frequentemente</option>
 <option value="4">Sempre</option>
 </select><hr>`;
});
function finalizar(){
 let s=0;
 perguntas.forEach((_,i)=>s+=parseInt(document.getElementById("q"+i).value));
 localStorage.setItem("score",s);
 window.location.href="pagamento.html";
}