const md5 = require("md5")

class Location {
    constructor(userId, {
            lat,
            lon,
            name,
            missionId
        }) {
        this.lat = lat
        this.lon = lon
        this.name = name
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
            userId: this.userId,
            missionId: this.missionId,
            lon: this.lon,
            lat: this.lat,
            name: this.name
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params
    }

    paramsDelete(id) {
        let data = {
            user: this.user,
            pass:  this.pass,
            mode: "del",
            id: id            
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
module.exports = Location