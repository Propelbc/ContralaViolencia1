(function(){
var Q=[["Si no deja moretones, no es violencia.",0,"La violencia psicológica, económica o digital también daña, aunque no deje marcas visibles."],
["Los celos son una prueba de amor.",0,"Los celos que controlan, revisan o prohíben son una forma de control, no de cariño."],
["La violencia solo les pasa a personas de bajos recursos.",0,"Ocurre en todos los niveles económicos, edades, escuelas y comunidades."],
["Quien agrede siempre se ve agresivo ante los demás.",0,"Muchas personas que agreden son amables en público. Por eso a veces cuesta creerle a quien lo vive."],
["Si alguien no se va de una relación violenta, es porque quiere quedarse.",0,"Influyen el miedo, las amenazas, la dependencia económica y la esperanza de que la otra persona cambie."],
["Pedir ayuda es una señal de fortaleza.",1,"Buscar apoyo es una decisión valiente y es el paso que más protege."]];
var qi=0,qs=0,qt=document.getElementById('qt'),qn=document.getElementById('qn'),qf=document.getElementById('qf'),qb=document.getElementById('qb'),qx=document.getElementById('qnext');
function qshow(){qb.style.display='';qx.hidden=true;qf.textContent='';
if(qi>=Q.length){qb.style.display='none';qn.textContent='Terminaste';qt.textContent='Acertaste '+qs+' de '+Q.length+'.';qf.textContent=qs>=5?'¡Muy bien! Ya distingues los mitos de la realidad.':'Repasa la sección Infórmate y vuelve a intentarlo.';qx.textContent='Jugar otra vez';qx.hidden=false;qi=-1;return}
qn.textContent='Frase '+(qi+1)+' de '+Q.length;qt.textContent='“'+Q[qi][0]+'”';qx.textContent='Siguiente'}
qb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||qx.hidden===false)return;var ok=+b.dataset.a===Q[qi][1];if(ok)qs++;
b.className=ok?'good':'bad';qf.textContent=(ok?'Correcto. ':'No exactamente. ')+Q[qi][2];qx.hidden=false;
[].forEach.call(qb.children,function(x){x.disabled=true});});
qx.addEventListener('click',function(){[].forEach.call(qb.children,function(x){x.disabled=false;x.className=''});if(qi===-1){qi=0;qs=0}else qi++;qshow()});
qshow();
})();
