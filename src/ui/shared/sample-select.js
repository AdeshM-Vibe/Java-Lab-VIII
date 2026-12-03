function sampleSelect(id,fn){return `<select id="${id}" onchange="${fn}">${samples.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('')}</select>`}
