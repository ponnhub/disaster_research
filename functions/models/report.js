const md5 = require("md5");
const { QUERY_MODE } = require("../constants");
const os = require('os');
class Report {
    #imgUrl;
    #thumbnailUrl
    #fullImageUrl
    #messageId

    constructor(userId, {
            id,
            missionId,
            lat,
            lon,
            name,
            content,
            contentType,
            location,
            caseId
        }) {

        this.user = "admin",
        this.pass = md5 ("admin")
        this.id = id
        this.userId = userId
        this.missionId = missionId
        this.caseId = caseId
        if (location) {
            this.name = location.name
            this.lat = location.lat
            this.lon = location.lon
        } else {
            this.lat = lat
            this.lon = lon
            this.name = name
        }
        this.content = content
        this.contentType = contentType
    }

    static editable() {
        return ['lat', 'lon', 'name', 'caseId']
    }

    setImgUrls(url) {

        this.#fullImageUrl =  url
        this.#imgUrl = url
        this.#thumbnailUrl = url

    }
    setImageUrls(host, fileName) {

        this.#fullImageUrl =  [`https://${host}`, (os.hostname() !== 'localhost' ? 'lineoa-hook/us-central1/' : '') + 'drc/static', fileName].join('/')
        this.#imgUrl = [`https://${host}`, (os.hostname() !== 'localhost' ? 'lineoa-hook/us-central1/' : '') + 'drc/static', 'm', fileName].join('/')
        this.#thumbnailUrl = [`https://${host}`, (os.hostname() !== 'localhost' ? 'lineoa-hook/us-central1/' : '') + 'drc/static', 's', fileName].join('/')

    }

    get imgUrl () {
        console.log('getting imgUrl');
        console.log(this.#imgUrl);
        return this.#imgUrl;
      }

    set imgUrl (value) {
        console.log('setting imgUrl');
        this.#imgUrl = value;
    }

    get thumbnailUrl () {
        console.log('getting thumbnailUrl');
        console.log(this.#thumbnailUrl);
        return this.#thumbnailUrl;
      }

    set thumbnailUrl (value) {
        console.log('setting thumbnailUrl');
        this.#thumbnailUrl = value;
    }

    get fullImageUrl () {
        console.log('getting fullImageUrl');
        console.log(this.#fullImageUrl);
        return this.#fullImageUrl;
      }

    set fullImageUrl (value) {
        console.log('setting fullImageUrl');
        this.#fullImageUrl = value;
    }


    get messageId () {
        console.log('getting messageId');
        console.log(this.#messageId);
        return this.#messageId;
      }

    set messageId (value) {
        console.log('setting messageId');
        this.#messageId = value;
    }

    fromJSON(json) {
        Object.entries(json).filter(([_, v]) => v).map(([k,v]) => this[k] = v)
    }

    toUrlParams(mode) {

        let data = {
            user: this.user,
            pass: this.pass,
            userId: this.userId,
            id: this.id,
            mode: mode || 'update',
            missionId: this.missionId,
            lon: this.lon || 0,
            lat: this.lat || 0,
            name: this.name,
            contentType: this.contentType,
            caseId: this.caseId
        }

        if (this.content) data.content = this.content

        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))
        // console.log(`params within class: ${JSON.stringify(params)}`);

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

    paramsGet(queryString, {
            selectFields
        }) {

        let data = {
            user: this.user,
            pass:  this.pass,
            mode: selectFields ? QUERY_MODE.SELECTFIELDS : "select",
            queryString : queryString,
            selectFields: ""
        }
        if (selectFields) data.selectFields = selectFields
        const params = new URLSearchParams()
        Object.entries(data).map(([k, v]) => params.append(k, v))

        // console.log(`params from within:` + JSON.stringify(params));
        return params

    }

}

module.exports = Report