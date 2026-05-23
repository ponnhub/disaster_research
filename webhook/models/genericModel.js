const md5 = require("md5")
const { QUERY_MODE } = require("../constants")

class GenericModel {
    
    constructor(mode){

        this.user = "admin",
        this.pass = md5 ("admin")
        this.mode = mode || QUERY_MODE.SELECT
    }
    
    fromJSON(json) {
        Object.entries(json).map(([k,v]) => this[k] = v)
    }


    toUrlParams(mode) {

        let data = {      
            user: this.user,
            pass:  this.pass,
            mode: mode || 'update'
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
module.exports = GenericModel