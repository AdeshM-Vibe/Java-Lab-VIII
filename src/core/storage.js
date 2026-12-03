let records=[];try{records=JSON.parse(localStorage.getItem('javaLabRecords')||'[]')}catch{}function record(topic,ok){records.push({topic,ok});try{localStorage.setItem('javaLabRecords',JSON.stringify(records))}catch{}}
function clearStoredRecords(){records=[];try{localStorage.removeItem("javaLabRecords")}catch{}}
