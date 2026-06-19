const { log } = require('console')
const os = require('os')

// info about current user
const user = os.userInfo()
console.log(user)

// System Uptime in Seconds
console.log(os.uptime())

const currentOS =  {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeNen: os.freemem()
}

console.log(currentOS);
