const md5 = require("md5")

class Mission {
    #location
    #operatorsCount
    
    constructor({missionName, status}){

        this.user = "admin",
        this.pass = md5 ("admin")
        this.missionName = missionName
        this.status = status
    }

    set operatorsCount (count) {
        this.#operatorsCount = count
    }

    get operatorsCount () {
        return this.#operatorsCount
    }

    set location (location)  {
        this.#location = location
    }

    get location () {
        return this.#location
    }

    fromJSON(json) {
        Object.entries(json).filter(([_, v]) => v).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {      
            user: this.user,
            pass:  this.pass,
            mode: mode || 'update',
            missionName:this.missionName,
            status: this.status
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.set(k, v))    

        return params
    }

    paramsDelete() {
        let data = {
            user: this.user,
            pass:  this.pass,
            mode: "del",
            missionId: this.missionId
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params
    }

    paramsGet(queryString) {

        let data = {
            user: this.user,
            pass:  this.pass,
            mode: "select",
            queryString : queryString
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params

    }

    paramsGetAllAccounts(missionId) {
        let data = {
            user: this.user,
            pass:  this.pass,
            mode: "select",
            queryString : `missionId='${missionId}'`
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params
    }
}
module.exports = Mission