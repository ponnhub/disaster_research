const md5 = require("md5")

class LineAccount {

    constructor({
            profile,
            groupId,
            rank,
            firstName,
            lastName,
            unit,
            editingmode,
        }) {
        if (profile) {
            this.userId = profile.userId
            this.pictureUrl = profile.pictureUrl,
            this.displayName = profile.displayName
        }
        this.user = "admin",
        this.pass = md5 ("admin")
        this.groupId = groupId
        this.firstName = firstName
        this.lastName = lastName
        this.rank = rank
        this.unit = unit
        this.editingmode = editingmode
    }

    static required() {
        return ['rank', 'firstName', 'lastName', 'unit']
    }

    fromJSON(json) {
        Object.entries(json).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {
            user: this.user,
            pass:  this.pass,
            userId:this.userId,
            groupId: this.groupId,
            mode: mode || 'update',
            displayName: this.displayName,
            pictureUrl: this.pictureUrl,
            rank: this.rank,
            firstName: this.firstName,
            lastName : this.lastName,
            unit : this.unit,
            editingmode: this.editingmode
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
            userId:this.userId            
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

    paramsEditMission(mode, id, missionId) {

        let data = {
            user: this.user,
            pass:  this.pass,
            mode: mode,
            id: id,
            userId: this.userId,
            missionId: this.missionId
        }
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))        

        return params


    }

}
module.exports = LineAccount