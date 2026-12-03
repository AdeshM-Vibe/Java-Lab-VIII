function feedback(id,ok,msg){$(id).textContent=(ok?'✓ Correct! ':'Try again. ')+msg;$(id).dataset.result=ok?'correct':'incorrect'}
