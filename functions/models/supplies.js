const md5 = require("md5")
const { QUERY_MODE } = require("../constants")

class Supplies {

    constructor({
        supplyName,
        balance,
        uom
        }) {
        
        this.user = "admin",
        this.pass = md5 ("admin")
        this.supplyName = supplyName
        this.balance = balance
        this.uom = uom
    }

    // static required() {
    //     return []
    // }

    fromJSON(json) {
        Object.entries(json).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {
            user: this.user,
            pass:  this.pass,
            userId:this.userId,
            mode: mode || 'update',
            supplyId: this.supplyId,
            supplyName: this.supplyName,
            balance: this.balance,
            uom: this.uom
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params
    }

    // paramsDelete() {
    //     let data = {
    //         user: this.user,
    //         pass:  this.pass,
    //         mode: "del",
    //         userId:this.userId            
    //     }
    //     const params = new URLSearchParams()
    //     Object.entries(data).map(([k, v]) => params.append(k, v))        

    //     return params
    // }

    paramsGetAll(queryString) {

        let data = {
            user: this.user,
            pass:  this.pass,
            mode: QUERY_MODE.BALANCE_ALL,
            queryString : queryString
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params

    }

    paramsGetMission(missionId) {

        let data = {
            user: this.user,
            pass:  this.pass,
            mode: QUERY_MODE.SUPPLIES_IN_MISSION,
            missionId : missionId
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params

    }

}
module.exports = Supplies