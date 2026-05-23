const md5 = require("md5")

class LineAccountsInMission {

    constructor({userId, missionId}){

        this.user = "admin",
        this.pass = md5 ("admin")
        this.userId = userId
        this.missionId = missionId
    }

    fromJSON(json) {
        Object.entries(json).filter(([_, v]) => v).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {      
            user: this.user,
            pass:  this.pass,
            mode: mode || 'update',
            userId:this.userId,
            missionId:this.missionId,
            id:this.id
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params
    }

    paramsDelete() {
        let data = {
            user: this.user,
            pass:  this.pass,
            mode: "del",
            id: this.id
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

}

module.exports = LineAccountsInMission