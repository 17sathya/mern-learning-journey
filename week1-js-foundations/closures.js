function makeCounter () {
    let count=0

    return function() {
        count++
        return count
    }
}

const counter =  makeCounter()  
console.log(counter()) //1
console.log(counter()) //2
console.log(counter()) //3


function debounce(fn,delay){
    let timer // closed over - persists across calls

    return function(...args){
        clearTimeout(timer)
        timer = setTimeout(()=> fn(...args),delay)
    }
}

const log = debounce((msg)=> console.log(msg),1000)
log("first")
log("second")
log("third")  // only "third" should appear , after 1 second


function createLogger(prefix){
    return function(message){
        console.log( prefix + " " + message )
    }
}

const authLog = createLogger("[AUTH]")
const dbLog = createLogger("[DB]")

authLog("User Logged In")
dbLog("connected to mongodb")
