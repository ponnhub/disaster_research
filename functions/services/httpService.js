const axios = require('axios').default
const https = require('https');
const {URLS, QUERY_MODE} = require('../constants')

class HTTPService {

    select = (url, params) => {

        const agent = new https.Agent({
            rejectUnauthorized: false
        });

        if(!params.mode) params.mode = QUERY_MODE.SELECT

        console.log(params);
        return new Promise(async(resolve, reject) => {
            await axios.post(url, params, {
                httpsAgent: agent,
                onDownloadProgress: progressEvent => {
                    const total = parseFloat(progressEvent.currentTarget.responseHeaders['Content-Length'])
                    const current = progressEvent.currentTarget.response.length

                    let percentCompleted = Math.floor(current / total * 100)
                    console.log('completed: ', percentCompleted)
                }
            })
            .then(response => {
                // console.log(params);
                let data = response.data;
                // console.log(`from crud:  ${data.status === 0 ? data.sql : JSON.stringify(data)}`);
                resolve(data);
            })
            .catch( error => {
                reject(error);
            })
        })
    }
    add = (url, params) => {

        const agent = new https.Agent({
            rejectUnauthorized: false
        });

        params.mode = QUERY_MODE.ADD

        return new Promise(async(resolve, reject) => {
            await axios.post(url, params, { httpsAgent: agent })
            .then(response => {
                // console.log(params);
                let data = response.data;
                // console.log(`from crud:  ${data.status === 0 ? data.sql : JSON.stringify(data)}`);
                resolve(data);
            })
            .catch( error => {
                reject(error);
            })
        })
    }
    update = (url, params) => {

        const agent = new https.Agent({
            rejectUnauthorized: false
        });
        params.mode = QUERY_MODE.UPDATE

        return new Promise(async(resolve, reject) => {
            await axios.post(url, params, { httpsAgent: agent })
            .then(response => {
                // console.log(params);
                let data = response.data;
                // console.log(`from crud:  ${data.status === 0 ? data.sql : JSON.stringify(data)}`);
                resolve(data);
            })
            .catch( error => {
                reject(error);
            })
        })
    }
    delete = (url, params) => {

        const agent = new https.Agent({
            rejectUnauthorized: false
        });
        params.mode = QUERY_MODE.DEL

        return new Promise(async(resolve, reject) => {
            await axios.post(url, params, { httpsAgent: agent })
            .then(response => {
                // console.log(params);
                let data = response.data;
                // console.log(`from crud:  ${data.status === 0 ? data.sql : JSON.stringify(data)}`);
                resolve(data);
            })
            .catch( error => {
                reject(error);
            })
        })
    }

    userSummary = async (params) => {

        console.log('in userSummary');

        let user = await new Promise(async (resolve, reject) => {
            console.log('in awaiting user');

            await axios.post(URLS.LINE_ACCOUNT, params)
                .then(response => {
                    let data = response.data;
                    // console.log(`url: ${URLS.LINE_ACCOUNT}\nfrom getUserSummary: ${data.status == 0 ? data.sql : JSON.stringify(data)}`);
                    if (data.status != 0) {
                        resolve(data);
                    }
                    resolve([]);
                })
                .catch( error => {
                    reject(error);
                })
        })

        let report = await new Promise(async (resolve, reject) => {
            console.log('in awaiting report');

            await axios.post(URLS.REPORT, {
                ...params,
                ...{
                    mode: QUERY_MODE.SELECTFIELDS,
                    selectFields: 'id'
                }
            })
                .then(response => {
                    let data = response.data;
                    // console.log(`url: ${URLS.REPORT}\nfrom getUserSummary: ${data.status == 0 ? data.sql : JSON.stringify(data.length)}`);

                    if (data.status != 0) {
                        resolve(data);
                    }
                    resolve([]);
                })
                .catch( error => {
                    reject(error);
                })
        })

        let missions = await new Promise(async (resolve, reject) => {

            let missionsOfAccount = await axios.post(URLS.MISSION_ACCOUNTS, params)
            .then(response => {
                if (response) {
                    let data = response.data;
                    // console.log(`url: ${URLS.MISSION}\nfrom getUserSummary: ${data.status == 0 ? data.sql : JSON.stringify(data)}`);

                    if (data.status != 0) {
                        return data;
                    }
                    return [];                
                }
            })
            .catch( error => {
                reject(error);
            })

            console.log(missionsOfAccount);

            let p = new URLSearchParams(params)
            // console.log(p);
            if (missionsOfAccount.length > 0) {
                let missionsArray = []
                await Promise.all(missionsOfAccount.map(async mission => {                    
                    p.set('queryString', `missionId=${mission.missionId}`)
                    // console.log(p);
                    await axios.post(URLS.MISSION, p)
                    .then(response => {
                        if (response) {
                            let data = response.data;  
                            // console.log(`url: ${URLS.MISSION}\nfrom getUserSummary: ${data.status == 0 ? data.sql : JSON.stringify(data)}`);
                                
                            Array.isArray(data) ? missionsArray = [...missionsArray, ...data] : missionsArray.push(data)
                        }
                    })
                    .catch( error => {
                        reject(error);
                    })

                }))      
                
                resolve(missionsArray)        
            } else {
                resolve([]);
            }

        })
        
        console.log('missions.length ' + missions.length);
        // console.log([user[0] || user, missions, report]);
        return [user[0] || user, missions, report];
    }

    accountsInMission = async (params) => {
        return new Promise(async(resolve, reject) => {
            await axios.post(URLS.MISSION_ACCOUNTS, params)
            .then(response => {
                // console.log(params);
                let data = response.data;
                // console.log(`from getAccountsInMission:  ${data.status === 0 ? data.sql : JSON.stringify(data)}`);
                resolve(data);
            })
            .catch( error => {
                reject(error);
            })
        })
    }

    bulkQuery = async (requests) => {
        let results = await Promise.all(requests.map((request) => {            
            return new Promise(async(resolve, reject) => {
                await axios.post(request.url, request.params, {

                    onDownloadProgress: progressEvent => {
                        const total = parseFloat(progressEvent.currentTarget.responseHeaders['Content-Length'])
                        const current = progressEvent.currentTarget.response.length

                        let percentCompleted = Math.floor(current / total * 100)
                        console.log('completed: ', percentCompleted)
                    }
                })
                .then(response => {
                    let data = response.data;
                    // request.url !== URLS.REPORT && console.log(`url: ${request.url}\nfrom getBulkSummary: ${request.params} : got ${data.status == 0 ? data.sql || data.message : data.length || '0'}`);
                    resolve(data);
                })
                .catch( error => {
                    reject(error);
                })
            })
        }))
        return results;
    }

}
module.exports = HTTPService