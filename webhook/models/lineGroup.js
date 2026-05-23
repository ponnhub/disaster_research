const md5 = require("md5")

class LineGroup {

    constructor(mode, groupId, {groupName, pictureUrl}){

        this.user = "admin",
        this.pass = md5 ("admin")
        this.mode = mode
        this.groupId = groupId
        this.groupName = groupName
        this.pictureUrl = pictureUrl
    }

    fromJSON(json) {
        Object.entries(json).filter(([_, v]) => v).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {      
            user: this.user,
            pass:  this.pass,
            mode: mode || 'update',
            groupId:this.groupId,
            groupName:this.groupName,
            pictureUrl:this.pictureUrl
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
            groupId: this.groupId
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

module.exports = LineGroup