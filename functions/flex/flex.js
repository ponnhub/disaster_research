const { KEY, THEMES, ASSETS, LINE_LIMITS, RANKS, googleMapsUrl, colors, ACTIONS, compare, PUBLIC_HOST, caseIds } = require("../constants");
const LineAccount = require("../models/lineAccount");
const Location = require("../models/location");
const Mission = require("../models/mission");
const Report = require("../models/report");

class Flex {

    /**
     *
     * @param {LineAccount} lineAccount
     */
    constructor(lineAccount){

        this.account = lineAccount
        this.theme = THEMES.lightBlue

    }

    /**
     *
     * @param {[]} missions
     */
     setMissions(missions) {
      this.missions = missions

  }

    /**
       *
       * @param {Mission} mission
       */
    setMission(mission) {
      this.mission = mission
    }

    /**
     *
     * @param {Location} location
     */
    setLocation(location) {
      this.location = location
    }

    /**
     *
     * @param {String} host
     */
    setHost(host) {
      this.host = host
    }

    concatenateName(user) {
      return [[(user.rank === 'undefined' ? "" : user.rank), (user.firstName === 'undefined' ? "" : user.firstName)].join(Array.from(user.rank).pop() === '.' ? '' : ' '), user.lastName === 'undefined' ? "" : user.lastName].join(' ')
    }

    static messagePayload = (text) => {
        return {
            type: "text",
            text: text
        };
    }

    static quickReply = (title, {items, altText}) => {
      return {
          type: 'text',
          text: title,
          altText: title || altText,
          quickReply: {
              items: items || []
          }
      }
    }

    static locationQuickReply = (name) => {
      return {
          type: 'text',
          text: `แก้ไขที่ตั้ง${name || ''}`,
          altText: `กรุณาแก้ไขที่ตั้ง${name && ' ' + name + ' '}บนมือถือ`,
          quickReply: {
              items: [{
                  type: 'action',
                  action: {
                      type: KEY.LOCATION,
                      label: 'เลือกจากแผนที่'
                  }
              }]
          }
      }
    }


    static caseIdQuickReply = (reportId, missionId) => {
      return {
          type: 'text',
          text: 'เลือกประเภทของรายงาน',
          altText: 'เลือกประเภทของรายงาน',
          quickReply: {
              items: Object.entries(caseIds).slice(0, 2).map(([key, id]) => {
                return {
                  type: 'action',
                  action: {
                    type: 'postback',
                    label: id.slice(0,20),
                    displayText: id,
                    data: `mode=${KEY.REPORT}&op=edit&key=caseId&caseId=${key}&reportId=${reportId}&missionId=${missionId}`
                }
              }
              })
          }
      }
    }


    static addNewReportQR = () => {
      return {
        type: 'text',
        text: "เลือกภาพ ถ่ายภาพ หรือพิมพ์รายละเอียดและส่งเพื่อเพิ่มรายงานใหม่",
        altText: "เลือกภาพ ถ่ายภาพ หรือพิมพ์รายละเอียดและส่งเพิ่มรายงานใหม่",
        quickReply: {
            items: [ACTIONS.camera, ACTIONS.photos, ACTIONS.openKeyboard, ACTIONS.webLiveLocation]
        }
      }
    }



    /**
     *
     * @param {[Report]} reports
     */
    setReports(reports) {
        this.reports =  reports
    }

    /**
     *
     * @param {THEMES} theme
     */
    setTheme(theme) {
        if (theme) {
            this.theme = theme
        } else {
            this.theme = THEMES.lightBlue
        }
    }

    welcome() {

        if (this.account) {
            let payload = {
                type: 'flex',
                altText : 'เร่ิมต้นใช้งาน',
                contents :  {
                    type: 'bubble',
                    size: "giga",
                    direction: 'ltr',
                    header: {
                        type: 'box',
                        layout: 'vertical',
                        paddingAll: '5px',
                        contents: [
                          {
                            type: 'box',
                            layout: 'horizontal',
                            paddingAll: '10px',
                            borderWidth: '2px',
                            borderColor: '#00C1FFFF',
                            cornerRadius: '10px',
                            contents: [
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 1,
                                contents: [
                                  {
                                    type: 'image',
                                    url: ASSETS.drcLogoSmall,
                                    aspectRatio: '1:1'
                                  }
                                ]
                              },
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 3,
                                spacing: 'md',
                                contents: [
                                  {
                                    type: 'filler'
                                  },
                                  {
                                    type: 'text',
                                    text: 'ระบบสั่งการรับส่งข้อมูลด้านบรรเทาสาธารณภัย ทอ.',
                                    weight: 'bold',
                                    color: this.theme.primaryTextColor,
                                    align: 'center',
                                    wrap: true,
                                    contents: []
                                  },
                                  {
                                    type: 'filler'
                                  },
                                  {
                                    type: 'text',
                                    text: 'ยินดีต้อนรับ',
                                    size: 'sm',
                                    color: this.theme.primaryTextColor,
                                    align: 'center',
                                    contents: []
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                      ,
                    body: {
                      type: 'box',
                      layout: 'vertical',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          contents: [
                            {
                              type: 'button',
                              action: {
                                type: 'postback',
                                label: 'เริ่มต้นใช้งาน',
                                displayText: 'เริ่มต้นใช้งาน',
                                data: `mode=${KEY.USER_VIEW_PROFILE}`
                              },
                              color: this.theme.secondaryDarkColor,
                              style: 'primary'
                            }
                          ]
                        }
                      ]
                    },
                    footer: {
                      type: 'box',
                      layout: 'horizontal',
                      backgroundColor: "#D6E5FFFF",
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          contents: [
                            {
                              type: 'filler'
                            }
                          ]
                        }
                      ]
                    }
                  }

            }
            return(payload)
        } else {
            return Flex.messagePayload('ไม่ได้กำหนดบัญชี')
        }
    }

    profile() {

        let user = this.account
        console.log(user);
        if (user) {

            return {
                type: "flex",
                altText: `โปรไฟล์ ${user.displayName}`,
                contents: {
                    type: 'bubble',
                    size: 'giga',
                    direction: 'ltr',
                    header: {
                        type: 'box',
                        paddingBottom: '5px',
                        layout: 'vertical',
                        contents: [
                          {
                            type: 'box',
                            layout: 'horizontal',
                            paddingAll: '10px',
                            borderWidth: '2px',
                            borderColor: this.theme.primaryDarkColor,
                            cornerRadius: '5px',
                            contents: [
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 1,
                                contents: [
                                  {
                                    type: 'image',
                                    url: ASSETS.drcLogoSmall,
                                    size: 'xs',
                                    aspectRatio: '1:1'
                                  }
                                ]
                              },
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 4,
                                spacing: 'md',
                                contents: [
                                  {
                                    type: 'spacer'
                                  },
                                  {
                                    type: 'text',
                                    text: 'ระบบสั่งการรับส่งข้อมูลด้านบรรเทาสาธารณภัย ทอ.',
                                    weight: 'bold',
                                    align: 'center',
                                    wrap: true,
                                    contents: []
                                  },
                                  {
                                    type: 'spacer'
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                      ,
                    body: {
                      type: 'box',
                      layout: 'vertical',
                      contents: [
                        {
                          type: 'box',
                          layout: 'horizontal',
                          spacing: 'md',
                          contents: [
                            {
                              type: 'box',
                              layout: 'vertical',
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#000000FF',
                              cornerRadius: '20px',
                              contents: [
                                {
                                  type: 'image',
                                  url: user.pictureUrl != 'undefined' ? user.pictureUrl : ASSETS.person_icon,
                                  size: 'xxs'
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'vertical',
                              contents: [
                                {
                                  type: 'box',
                                  layout: 'horizontal',
                                  spacing: 'xs',
                                  contents: [
                                    {
                                      type: 'box',
                                      layout: 'horizontal',
                                      action: {
                                        type: 'postback',
                                        label: 'แก้ไขยศ',
                                        displayText: 'แก้ไขยศ',
                                        data: `mode=${KEY.USER_VIEW_PROFILE}&key=rank`
                                      },
                                      contents: [{
                                        type: 'text',
                                        text: (user && user.rank != 'undefined') ? user.rank : '[ยศ]',
                                        wrap: true,
                                        align: 'end',
                                        contents: []
                                      }]
                                    },
                                    {
                                      type: 'box',
                                      layout: 'horizontal',
                                      action: {
                                        type: 'postback',
                                        label: 'แก้ไขชื่อ',
                                        displayText: 'แก้ไขชื่อ',
                                        data: `mode=${KEY.USER_VIEW_PROFILE}&key=firstName`
                                      },
                                      contents: [{
                                        type: 'text',
                                        text: (user && user.firstName != 'undefined') ? user.firstName : '[ชื่อ]',
                                        wrap: true,
                                        align: 'start',
                                        contents: []
                                      }]
                                    },
                                    {
                                      type: 'box',
                                      layout: 'horizontal',
                                      action: {
                                        type: 'postback',
                                        label: 'แก้ไขนามสกุล',
                                        displayText: 'แก้ไขนามสกุล',
                                        data: `mode=${KEY.USER_VIEW_PROFILE}&key=lastName`
                                      },
                                      contents: [
                                        {
                                          type: 'text',
                                          text: (user && user.lastName != 'undefined') ? user.lastName : '[นามสกุล]',
                                          wrap: true,
                                          align: 'start',
                                          contents: []
                                        }]
                                    },
                                    {
                                      type: 'filler'
                                    }
                                  ]
                                  },
                                
                                {
                                  type: 'spacer'
                                }
                              ]
                            }
                          ]
                        },
                        {
                          type: 'box',
                          layout: 'vertical',
                          spacing: 'sm',
                          contents: [
                            {
                              type: 'box',
                              layout: 'horizontal',
                              spacing: 'md',
                              contents: [
                                {
                                  type: 'box',
                                  layout: 'vertical',
                                  flex: 1,
                                  spacing: 'md',
                                  contents: [
                                    {
                                      type: 'filler'
                                    },
                                    {
                                      type: 'text',
                                      text: 'หน่วย',
                                      align: 'center',
                                      contents: []
                                    },
                                    {
                                      type: 'filler'
                                    }
                                  ]
                                },
                                {
                                  type: 'box',
                                  layout: 'vertical',
                                  flex: 3,
                                  paddingAll: '10px',
                                  borderWidth: '1px',
                                  borderColor: '#003AACFF',
                                  cornerRadius: '5px',
                                  action: {
                                    type: 'postback',
                                    label: 'แก้ไขหน่วย',
                                    displayText: 'แก้ไขหน่วย',
                                    data: `mode=${KEY.USER_VIEW_PROFILE}&key=unit`
                                  },
                                  contents: [
                                    {
                                      type: 'text',
                                      wrap:true,
                                      text: user.unit === 'undefined' ? "โปรดเลือกหน่วย" : user.unit,
                                      contents: []
                                    }
                                  ]
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'vertical',
                              spacing: 'sm',
                              paddingAll: '10px',
                              contents: [
                                {
                                  type: 'text',
                                  text: 'ประวัติภารกิจ',
                                  margin: 'md',
                                  contents: [
                                    {
                                      type: 'span',
                                      text: 'ประวัติภารกิจ'
                                    },
                                    {
                                      type: 'span',
                                      text: this.missions && this.missions.length > 0 ? ` รวม ${this.missions.length} ภารกิจ` : ' ยังไม่มีภารกิจ',
                                      size: 'xs'
                                    }
                                  ]
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'horizontal',
                              spacing: 'md',
                              contents: [
                                {
                                  type: 'filler',
                                  flex: 1
                                },
                                {
                                  type: 'button',
                                  action: {
                                    type: 'postback',
                                    label: KEY.MISSION_LIST_LABEL,
                                    displayText: KEY.MISSION_LIST_LABEL,
                                    data: `mode=${KEY.MISSION_LIST}`
                                  },
                                  flex: 2,
                                  style: 'secondary'
                                },
                                {
                                  type: 'filler',
                                  flex: 1
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                    ,
                    footer: {
                        type: 'box',
                        layout: 'horizontal',
                        height: '10px',
                        backgroundColor: '#D6E5FFFF',
                        contents: [{
                            type: 'box',
                            layout: 'vertical',
                            contents: [{
                                type: 'filler'
                            }]
                        }]
                    }
                }
            }
        } else {
            return Flex.messagePayload('ไม่ได้ระบุบัญชีผู้ใช้')
        }
    }

    dialogCompleteProfile(key) {

      switch (key) {
          case 'rank':
            return this.optionsQuickReply(RANKS, 0, KEY.USER_EDIT_PROFILE_RANK, 'โปรดป้อนหรือเลือกยศคุณ', 'rank')
          case 'firstName':
              return Flex.messagePayload('โปรดป้อนชื่อคุณ')
          case 'lastName':
              return Flex.messagePayload('โปรดป้อนนามสกุลคุณ')
          case 'unit':
            return Flex.messagePayload('โปรดป้อนชื่อหน่วยของคุณ')
          default:
            return []
      }
  }


  dialogCompleteReport(key, report, messageId) {

    switch (key) {
        case 'caseId':
          console.log('passing caseid');
          return Flex.caseIdQuickReply(report.id, report.missionId)
        case 'lat':
        case 'lon':
        case 'name':
              let delQR = Flex.quickReply('หากผิดพลาดให้ลบ', {})
              delQR.quickReply.items= [{
                  type: 'action',
                  action: {
                      type: 'postback',
                      label: '❌ ลบรายงาน', //🗑
                      data: `mode=${KEY.REPORT}&op=rm`
                  }
              }]  
              let inheritItem = {
                type: 'action',
                action: {
                    type: 'postback',
                    label: '📍ใช้ตำแหน่งภารกิจ',
                    displayText: 'ใช้ตำแหน่งเดียวกับภารกิจ',
                    data: `mode=${KEY.LOCATION}&inherit=true&reportId=${report.id || "new"}&missionId=${report.missionId}&messageId=${messageId}`
                }
              }
              let locationQR = Flex.locationQuickReply(`เลือกตำแหน่งของรายงานนี้`)
              locationQR.quickReply.items.push(inheritItem)
              locationQR.quickReply.items.push(delQR.quickReply.items[0])
              return locationQR                 
        default:
          return []
      }
    }

  missionList(missions) {
      // console.log(`from flex: ${JSON.stringify(this.missions)}`);
      console.log('missions.length '+missions.length);
        if (this.account) {
          let user = this.account
            return {
                type: "flex",
                altText: "รายชื่อภารกิจ",
                contents: {
                    type: 'bubble',
                    size: 'giga',
                    direction: 'ltr',
                    header: {
                      type: 'box',
                      paddingBottom: '5px',
                      layout: 'vertical',
                      contents: [
                        {
                          type: 'box',
                          layout: 'horizontal',
                          paddingAll: '10px',
                          borderWidth: '2px',
                          borderColor: this.theme.primaryDarkColor,
                          cornerRadius: '5px',
                          contents: [
                            {
                              type: 'box',
                              layout: 'vertical',
                              flex: 1,
                              contents: [
                                {
                                  type: 'image',
                                  url: ASSETS.drcLogoSmall,
                                  size: 'xs',
                                  aspectRatio: '1:1'
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'vertical',
                              flex: 4,
                              spacing: 'md',
                              contents: [
                                {
                                  type: 'spacer'
                                },
                                {
                                  type: 'text',
                                  text: 'ระบบสั่งการรับส่งข้อมูลด้านบรรเทาสาธารณภัย ทอ.',
                                  weight: 'bold',
                                  align: 'center',
                                  wrap: true,
                                  contents: []
                                },
                                {
                                  type: 'spacer'
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    },
                    body: {
                      type: 'box',
                      layout: 'vertical',
                      spacing: 'sm',
                      contents: [
                        {
                          type: 'box',
                          layout: 'horizontal',
                          spacing: 'md',
                          contents: [
                            {
                              type: 'box',
                              layout: 'vertical',
                              width: '40px',
                              height: '40px',
                              backgroundColor: '#000000FF',
                              cornerRadius: '20px',
                              contents: [
                                {
                                  type: 'image',
                                  url: user.pictureUrl != 'undefined' ? user.pictureUrl : ASSETS.person_icon ,
                                  size: 'xxs'
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'vertical',
                              contents: [
                                {
                                  type: 'spacer'
                                },
                                {
                                  type: 'text',
                                  text: this.concatenateName(user),
                                  flex: 4,
                                  align: 'start',
                                  wrap: true,
                                  contents: []
                                },
                                {
                                  type: 'spacer'
                                }
                              ]
                            }
                          ]
                        },
                        ...!missions || missions.length === 0 ? [{
                          type: 'box',
                          layout: 'vertical',
                          spacing: 'sm',
                          paddingAll: '10px',
                          contents: [
                            {
                              type: 'text',
                              text: 'ยังไม่มีภารกิจ',
                              size: 'xs',
                              color: colors.red,
                              margin: 'md',
                              align: 'center',
                              contents: []
                              },
                              {
                                type: 'button',
                                action: {
                                  type: 'postback',
                                  label: KEY.MISSION_LIST_LABEL,
                                  displayText: KEY.MISSION_LIST_LABEL,
                                  data: `mode=${KEY.MISSION_LIST}`
                                },
                                flex: 2,
                                style: 'secondary'
                              }]
                            }]: missions.map(mission => {
                          return {
                            type: 'box',
                            layout: 'horizontal',
                            spacing: 'md',
                            contents: [
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 2,
                                paddingAll: '10px',
                                borderWidth: '1px',
                                borderColor: mission.current ? '#FF0000FF' : '#AAAAAAFF',
                                cornerRadius: '5px',
                                contents: [
                                  {
                                    type: 'text',
                                    text: mission.missionName,
                                    contents: []
                                  }
                                ]
                              },
                              {
                                type: 'box',
                                layout: 'vertical',
                                flex: 1,
                                spacing: 'md',
                                contents: [
                                  {
                                    type: 'button',
                                    action: {
                                      type: 'postback',
                                      label: "เลือก",
                                      displayText: `เลือกภารกิจ ${mission.missionName}`,
                                      data: `mode=${KEY.MISSION}&missionId=${mission.missionId}`
                                    },
                                    color: this.theme.secondaryDarkColor,
                                    style: 'primary'
                                  }
                                ]
                              }
                            ]
                          }
                          // {
                          //   type: 'box',
                          //   layout: 'horizontal',
                          //   spacing: 'md',
                          //   contents: [
                          //     {
                          //       type: 'box',
                          //       layout: 'vertical',
                          //       flex: 3,
                          //       paddingAll: '10px',
                          //       borderWidth: '1px',
                          //       borderColor: '#C5C5C5FF',
                          //       cornerRadius: '5px',
                          //       contents: [
                          //         {
                          //           type: 'text',
                          //           text: 'ภารกิจเก่า',
                          //           contents: []
                          //         }
                          //       ]
                          //     },
                          //     {
                          //       type: 'box',
                          //       layout: 'vertical',
                          //       flex: 1,
                          //       spacing: 'md',
                          //       contents: [
                          //         {
                          //           type: 'button',
                          //           action: {
                          //             type: 'postback',
                          //             label: "เลือก",
                          //             displayText: "เลือกภารกิจเก่า",
                          //             data: `mode=${KEY.MISSION}&id=`
                          //           },
                          //           color: this.theme.secondaryLightColor,
                          //           style: 'secondary'
                          //         }
                          //       ]
                          //     }
                          //   ]
                          // }
                        })
                      ]
                    },
                    footer: {
                      type: 'box',
                      layout: 'horizontal',
                      height: '10px',
                      backgroundColor: '#D6E5FFFF',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          contents: [
                            {
                              type: 'filler'
                            }
                          ]
                        }
                      ]
                    }
                  }


            }
        }
    }

    /**
     *
     * @param {Mission} mission
     * @returns
     */

    missionPayload(mission) {
      let user = this.account
      // let mission = this.mission

      if (!mission) {
        return Flex.messagePayload('ยังไม่ได้เลือกภารกิจ')
      } else {
        return {
            type: "flex",
            altText: `รายละเอียดภารกิจ ${mission.missionName}`,
            contents: {
                type: 'bubble',
                size: 'giga',
                direction: 'ltr',
                header: {
                  type: 'box',
                  paddingBottom: '5px',
                  layout: 'vertical',
                  contents: [
                    {
                      type: 'box',
                      layout: 'horizontal',
                      paddingAll: '10px',
                      borderWidth: '2px',
                      borderColor: this.theme.primaryDarkColor,
                      cornerRadius: '5px',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          flex: 1,
                          contents: [
                            {
                              type: 'image',
                              url: ASSETS.drcLogoSmall,
                              size: 'xs',
                              aspectRatio: '1:1'
                            }
                          ]
                        },
                        {
                          type: 'box',
                          layout: 'vertical',
                          flex: 4,
                          spacing: 'md',
                          contents: [
                            {
                              type: 'spacer'
                            },
                            {
                              type: 'text',
                              text: 'ระบบสั่งการรับส่งข้อมูลด้านบรรเทาสาธารณภัย ทอ.',
                              weight: 'bold',
                              align: 'center',
                              wrap: true,
                              contents: []
                            },
                            {
                              type: 'spacer'
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                body: {
                  type: 'box',
                  layout: 'vertical',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'md',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          width: '40px',
                          height: '40px',
                          backgroundColor: '#000000FF',
                          cornerRadius: '20px',
                          contents: [
                            {
                              type: 'image',
                              url: user.pictureUrl != 'undefined' ? user.pictureUrl : ASSETS.person_icon,
                              size: 'xxs'
                            }
                          ]
                        },
                        {
                          type: 'box',
                          layout: 'vertical',
                          contents: [
                            {
                              type: 'spacer'
                            },
                            {
                              type: 'text',
                              text: this.concatenateName(user),
                              flex: 4,
                              align: 'start',
                              wrap: true,
                              contents: []
                            },
                            {
                              type: 'spacer'
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'vertical',
                      spacing: 'none',
                      contents: [
                        {
                          type: 'box',
                          layout: 'horizontal',
                          flex: 1,
                          paddingAll: '10px',
                          paddingTop: '0px',
                          paddingBottom: '0px',
                          contents: [
                            {
                              type: 'text',
                              size:"xxs",
                              flex: 1,
                              text: 'ชื่อภารกิจ',
                              align: 'start',
                              contents: []
                            },
                            {type: 'filler'},
                            ...mission.operatorsCount ? [{
                              type: 'text',
                              flex: 3,
                              size:"xxs",
                              text: `จำนวนผู้ปฏิบัติ ${mission.operatorsCount} คน`,
                              align: 'end',
                              contents: []
                            }] : [],

                          ]
                        },
                        {
                          type: 'box',
                          layout: 'vertical',
                          flex: 2,
                          paddingAll: '10px',
                          borderWidth: '1px',
                          borderColor: '#C5C5C5FF',
                          cornerRadius: '5px',
                          contents: [
                            {
                              type: 'text',
                              text: mission.missionName,
                              wrap: true,
                              contents: []
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'vertical',
                      spacing: 'none',
                      action: this.location ? {
                          type: 'uri',
                          label: "maps",
                          uri: googleMapsUrl({
                            lat: this.location.lat,
                            lon: this.location.lon
                          }, 'direction')
                      } : null,
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          flex: 1,
                          paddingAll: '10px',
                          paddingTop: '0px',
                          paddingBottom: '0px',
                          contents: [
                            {
                              type: 'text',
                              size:"xs",
                              text: 'ตำแหน่งที่ตั้ง',
                              align: 'start',
                              contents: []
                            }
                          ]
                        },
                        {
                          type: 'box',
                          layout: 'vertical',
                          flex: 2,
                          paddingAll: '10px',
                          borderWidth: '1px',
                          borderColor: '#C5C5C5FF',
                          cornerRadius: '5px',
                          contents: [
                            {
                              type: 'text',
                              wrap:true,
                              text: `📍​ ${this.location && this.location.name || 'โปรดเลือกสถานที่'}`,
                              contents: []
                            }
                          ]
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'horizontal',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          contents: [
                            {
                              type: 'spacer'
                            },
                            {
                              type: 'text',
                              text: this.reports && this.reports.length > 0 ? `มีบันทึกไว้แล้ว\n${this.reports.length} รายงาน` : 'ยังไม่มีการบันทึกรายงาน',
                              align: 'center',
                              ...(!this.reports || this.reports.length == 0) && {color: this.theme.secondaryLightColor},
                              wrap: true,
                              gravity: 'center',
                              ...!this.reports || this.reports.length === 0 ? {
                                color: colors.red,
                                size: "xxs",
                              } : {},
                              contents: []
                            },
                            {
                              type: 'spacer'
                            }
                          ]
                        },
                        {
                          type: 'button',
                          action: {
                            type: 'postback',
                            label: KEY.REPORT_LABEL,
                            displayText: KEY.REPORT_LABEL,
                            data: `mode=${KEY.REPORT}&missionId=${mission.missionId}`
                          },
                          color: this.theme.secondaryDarkColor,
                          style: 'primary'
                        }
                      ]
                    }
                  ]
                },
                footer: {
                  type: 'box',
                  layout: 'horizontal',
                  height: '10px',
                  backgroundColor: '#D6E5FFFF',
                  contents: [
                    {
                      type: 'box',
                      layout: 'vertical',
                      contents: [
                        {
                          type: 'filler'
                        }
                      ]
                    }
                  ]
                }
              }

        }
      }
    }

    /**
     *
     * @param {Report} report
     * @param {Mission} mission
     * @returns
     */
    reportPayload(report, mission) {
      if (!report) {
        return Flex.messagePayload('ยังไม่ได้เลือกรายงาน')
      } else {

        // console.log(report)

        let reportParams = {};
        Report.editable().map(key => {
          reportParams[key] =  report[key]
        })
        let searchParams = new URLSearchParams(reportParams)
        console.log(searchParams.toString());

         return {
          type: 'flex',
          altText : `รายงานในภารกิจ  ${mission.missionName}`,
          contents : {
            type: 'bubble',
            direction: 'ltr',
            header: {
              type: 'box',
              layout: 'vertical',
              paddingAll: '10px',
              backgroundColor: report.caseId == 3 ? colors.green : report.caseId == 2 ? colors.red : this.theme.primaryLightColor,
              action: {
                type: 'postback',
                label: 'แก้ไขประเภทรายงาน',
                displayText: 'แก้ไขประเภทรายงาน',
                data: `mode=${KEY.REPORT}&op=edit&reportId=${report.id}&missionId=${report.missionId}&key=caseId&editingCaseId=true`
            },
              contents: [
                {
                  type: 'text',
                  text: `รายงาน${mission ? `ของภารกิจ ${mission.missionName}` :'ใหม่'}`,
                  wrap: true,
                  align: 'center',
                  contents: []
                }
              ]
            },
            hero: report.contentType !== 'string' ? {
              type: 'image',
              url: report.imgUrl,
              size: 'full',
              aspectRatio: '1:1',
              aspectMode: 'cover',
              action: {
                type: 'uri',
                label: "⇩", // 💾
                uri: report.fullImageUrl//.displayImage.replace('http://localhost/', PUBLIC_HOST)
              }
            }: null,
            body: {
              type: 'box',
              layout: 'vertical',
              contents: [
                {
                  type: 'box',
                  layout: 'vertical',
                  spacing: 'md',
                  contents: [
                    ...report.contentType === 'string' ? [{
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'sm',
                      contents: [
                        {
                          type: 'text',
                          text:  'รายละเอียด',
                          color: this.theme.secondaryLightColor,
                          size: 'xs',
                          align: 'start',
                          wrap: true,
                          gravity: 'center',
                          contents: []
                        }
                      ]
                    },{
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'sm',
                      borderWidth: '1px',
                      paddingAll: '10px',
                      borderColor: '#000000FF',
                      cornerRadius: '5px',
                      contents: [
                        {
                          type: 'text',
                          text:  [report.content.slice(0, Math.min(250, report.content.length)), ''].join(report.content.length > 250 ? ' [...อ่านต่อ]' : ''),
                          align: 'start',
                          wrap: true,
                          gravity: 'center',
                          contents: []
                        }
                      ]
                    }] : [],
                    {
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'sm',
                      borderWidth: '1px',
                      backgroundColor: '#8AE8FFCC',
                      borderColor: '#000000FF',
                      cornerRadius: '5px',
                      action: report.lat && report.lon ? {
                          type: 'uri',
                          label: "maps",
                          uri: googleMapsUrl({
                            lat: report.lat,
                            lon: report.lon
                          }, 'direction')
                      } : null,
                      contents: [
                        {
                          type: 'text',
                          text:  `📍${report.name || 'เลือกสถานที่'}`,
                          align: 'center',
                          wrap: true,
                          gravity: 'center',
                          contents: []
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'sm',
                      backgroundColor: '#B0F2FFCC',
                      cornerRadius: '5px',
                      contents: [
                        {
                          type: 'text',
                          text: 'latitude:',
                          size: 'xs',
                          flex: 1,
                          align: 'end',
                          gravity: 'center',
                          contents: []
                        },
                        {
                          type: 'text',
                          text: `${report.lat || "0"}`,
                          size: 'sm',
                          flex: 3,
                          align: 'start',
                          gravity: 'center',
                          contents: []
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'sm',
                      backgroundColor: '#B0F2FFCC',
                      cornerRadius: '5px',
                      contents: [
                        {
                          type: 'text',
                          text: 'longitude:',
                          size: 'xs',
                          flex: 1,
                          align: 'end',
                          gravity: 'center',
                          contents: []
                        },
                        {
                          type: 'text',
                          text: `${report.lon || " "}`,
                          size: 'sm',
                          flex: 3,
                          align: 'start',
                          gravity: 'center',
                          contents: []
                        }
                      ]
                    },
                    {
                      type: 'box',
                      layout: 'horizontal',
                      spacing: 'md',
                      contents: [
                        {
                          type: 'box',
                          layout: 'vertical',
                          width: '28px',
                          height: '28px',
                          cornerRadius: '14px',
                          contents: [
                            {
                              type: 'image',
                              url: this.account.pictureUrl != 'undefined' ?  this.account.pictureUrl : ASSETS.person_icon
                            }
                          ]
                        },
                        {
                          type: 'box',
                          layout: 'horizontal',
                          spacing: 'sm',
                          paddingAll: '2px',
                          backgroundColor: '#B4D3FFCC',
                          cornerRadius: '5px',
                          contents: [
                            {
                              type: 'text',
                              text: this.concatenateName(this.account) || this.account.displayName,
                              align: 'center',
                              gravity: 'center',
                              contents: []
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {type: 'filler'},
                {
                  type: 'box',
                  layout: 'horizontal',
                  paddingAll: "10px",
                  spacing: "md",
                  contents: [
                  //   ...report.imgUrl ? [{
                  //   type: 'button',
                  //   action: {
                  //       type: 'uri',
                  //       label: "🏞", // 💾 ⇩ เปิดภาพ
                  //       uri: report.displayImage.replace('http://localhost/', PUBLIC_HOST)
                  //   },
                  //   height: 'sm',
                  //   style: 'link'
                  // }] : [],
                  {
                    type: 'button',
                    action: {
                        type: 'postback',
                        label: 'แก้ไข',
                        displayText: `แก้ไขรายงาน ${report.name}`,
                        data: `mode=${KEY.REPORT}&op=edit&reportId=${report.id}&missionId=${mission.missionId}`
                    },
                    height: 'sm',
                    color: this.theme.primaryDarkColor,
                    style: 'primary'
                  },{
                    type: 'button',
                    action: {
                      type: 'postback',
                      label: 'ลบ',
                      displayText: 'ลบ',
                      data: `mode=${KEY.REPORT}&op=del&reportId=${report.id}&missionId=${mission.missionId}`
                    },
                    height: 'sm',
                    style: 'primary',
                    color: '#FF0000FF',
                    height: 'sm',
                  }
                ]}
              ]
            },
            footer: {
              type: 'box',
              layout: 'horizontal',
              spacing: 'lg',
              height: '10px',
              backgroundColor: '#D6E5FFFF',
              contents: [
                ...report.imgUrl ? [{
                  type: 'button',
                  action: {
                      type: 'uri',
                      label: "🏞", // 💾⇩เปิดภาพ
                      uri: report.fullImageUrl//.replace('http://localhost/', PUBLIC_HOST)
                  },
                  height: 'sm',
                  style: 'link'
                }] : [],{
                  type: 'button',
                  action: {
                      type: 'postback',
                      label: 'แก้ไข',
                      displayText: `แก้ไขรายงาน ${report.name}`,
                      data: `mode=${KEY.REPORT}&op=edit&reportId=${report.id}&missionId=${mission.missionId}`
                  },
                  height: 'sm',
                  style: 'link'
                },{
                  type: 'button',
                  action: {
                    type: 'postback',
                    label: 'ลบ',
                    displayText: 'ลบ',
                    data: `mode=${KEY.REPORT}&op=del&reportId=${report.id}&missionId=${mission.missionId}`
                  },
                  height: 'sm',
                  style: 'link',
                  color: '#FF0000FF',
                  height: 'sm',
                }
              ]
            }
          }
        }

    }

    }


    missionTextReports(reports, page) {

      return {
        type: "flex",
        altText: "ภาพหรือวิดีโอทั้งหมด",
        contents : {
            type: 'carousel',
            contents: reports.map(report => {
              return {
                type: 'box',
                layout: 'vertical',
                paddingAll: '10px',
                borderWidth: '1px',
                borderColor: '#000000FF',
                cornerRadius: '5px',
                contents: [{
                  type: 'text',
                  wrap: true,
                  text: [report.content.slice(0, Math.min(250, report.content.length)), ''].join(report.content.length > 250 ? ' [...อ่านต่อ]' : ''),
                  contents: []
                }]
              }
            })

          }
    }



    }

    /**
     *
     * @param {Mission} mission
     * @param {[Report]} reports
     * @returns
     */
    missionDetailsCarousel(mission, reports, supplies, pageNum) {

      if (!this.location) {
        return Flex.locationQuickReply()
      }

      let user = this.account

      if (user) {



      let page = Number(pageNum || 0)

      const start = page == 0 ? 0 : page * LINE_LIMITS.MAX_NUM_CAROUSELS; // not larger than 9
      const end = Math.min((page + 1) * (LINE_LIMITS.MAX_NUM_CAROUSELS), reports.length);


      let text = 'กดปุ่มเพื่อดูเพิ่มเติมหรือย้อนกลับ'
      
      let optionsPayload
      
      if (reports.length / LINE_LIMITS.MAX_NUM_CAROUSELS > 1)       {
        optionsPayload = Flex.quickReply(text, {});
        optionsPayload.text = `${text}${reports.length / LINE_LIMITS.MAX_NUM_CAROUSELS > 1 ? `\n[กำลังแสดง ${start + 1}-${end} จาก ${reports.length}]` : ''}`;

        let missionId = mission.missionId
        // return optionsPayload;
        if (page > 0) {
          //  display previous
          let data = `mode=${KEY.REPORT}&page=${page - 1}&missionId=${missionId}`        
          optionsPayload.quickReply.items.push(this.navigatorActionQuickReplyItem(KEY.PREVIOUS.mode, data, "ย้อนกลับ"));
        }
        let data = `mode=${KEY.REPORT}&page=${page + 1}&missionId=${missionId}`
        if (end < reports.length) {
          optionsPayload.quickReply.items.push(this.navigatorActionQuickReplyItem(KEY.NEXT.mode, data,  "หน้าถัดไป"))
        };}




          let imageReports = reports.filter(report => report.contentType !== 'string')
          let sortingOrder = {
            'string': 999
        }
        reports.sort(compare('contentType', 'desc', sortingOrder))

        console.log(start, end);



        let payloads = [{
          type: "flex",
          altText: `${mission.missionName}`,
          contents : {
              type: 'carousel',
              contents:[
              ...!page || page == 0 ? [
                {
                  type: 'bubble',
                  direction: 'ltr',
                  header: {
                    type: 'box',
                    paddingBottom: '5px',
                    layout: 'vertical',
                    contents: [
                      {
                        type: 'box',
                        layout: 'horizontal',
                        paddingAll: '10px',
                        borderWidth: '2px',
                        borderColor: this.theme.primaryDarkColor,
                        cornerRadius: '5px',
                        contents: [
                          {
                            type: 'box',
                            layout: 'vertical',
                            flex: 1,
                            contents: [
                              {
                                type: 'image',
                                url: ASSETS.drcLogoSmall,
                                size: 'xs',
                                aspectRatio: '1:1'
                              }
                            ]
                          },
                          {
                            type: 'box',
                            layout: 'vertical',
                            flex: 4,
                            spacing: 'md',
                            contents: [
                              {
                                type: 'spacer'
                              },
                              {
                                type: 'text',
                                text: 'ระบบสั่งการรับส่งข้อมูลด้านบรรเทาสาธารณภัย ทอ.',
                                weight: 'bold',
                                align: 'center',
                                wrap: true,
                                contents: []
                              },
                              {
                                type: 'spacer'
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  body: {
                    type: 'box',
                    layout: 'vertical',
                    spacing: 'sm',
                    contents: [
                      {
                        type: 'box',
                        layout: 'horizontal',
                        spacing: 'md',
                        contents: [
                          {
                            type: 'box',
                            layout: 'vertical',
                            width: '40px',
                            height: '40px',
                            backgroundColor: '#000000FF',
                            cornerRadius: '20px',
                            contents: [
                              {
                                type: 'image',
                                url: this.account.pictureUrl != 'undefined' ?  this.account.pictureUrl : ASSETS.person_icon,
                                size: 'xxs'
                              }
                            ]
                          },
                          {
                            type: 'box',
                            layout: 'vertical',
                            contents: [
                              {
                                type: 'spacer'
                              },
                              {
                                type: 'text',
                                text: this.concatenateName(user),
                                flex: 4,
                                align: 'start',
                                wrap: true,
                                contents: []
                              },
                              {
                                type: 'spacer'
                              }
                            ]
                          }
                        ]
                      },
                      {
                        type: 'box',
                        layout: 'vertical',
                        spacing: 'none',
                        contents: [
                          {
                            type: 'box',
                            layout: 'vertical',
                            paddingAll: '10px',
                            paddingBottom: "0px",
                            contents: [
                              {
                                type: 'text',
                                text: 'ชื่อภารกิจ',
                                size:"xxs",
                                align: 'start',
                                contents: []
                              }
                            ]
                          },
                          {
                            type: 'box',
                            layout: 'vertical',
                            paddingAll: '10px',
                            borderWidth: '1px',
                            borderColor: '#C5C5C5FF',
                            cornerRadius: '5px',
                            contents: [
                              {
                                type: 'text',
                                text: mission.missionName,
                                wrap: true,
                                contents: []
                              }
                            ]
                          }
                        ]
                      },
                      {
                        type: 'box',
                        layout: 'vertical',
                        spacing: 'none',
                        contents: [
                          {
                            type: 'box',
                            layout: 'vertical',
                            paddingAll: '10px',
                            paddingTop: "0px",
                            paddingBottom: "0px",
                            contents: [
                              {
                                type: 'text',
                                size:"xxs",
                                text: 'ตำแหน่งที่ตั้ง',
                                align: 'start',
                                contents: []
                              }
                            ]
                          },
                          {
                            type: 'box',
                            layout: 'horizontal',
                            paddingAll: '10px',
                            borderWidth: '1px',
                            borderColor: '#000000FF',
                            cornerRadius: '5px',
                            action: {
                                type: 'uri',
                                label: "maps",
                                uri: googleMapsUrl({
                                  lat: this.location.lat,
                                  lon: this.location.lon
                                }, 'direction')
                            },
                            contents: [
                              {
                                type: 'text',
                                text: `📍​ ${this.location.name}`, //แก้ไข ✍️
                                contents: []
                              }
                            ]
                          }
                        ]
                      },
                      {
                        type: 'box',
                        layout: 'horizontal',
                        spacing: 'none',
                        contents: [
                          {
                            type: 'box',
                            layout: 'vertical',
                            paddingAll: '10px',
                            paddingTop: '0px',
                            paddingBottom: '0px',
                            contents: [
                              {
                                type: 'text',
                                size:"xs",
                                text: `จำนวนภาพ ${reports.filter(report => report.contentType !== 'string').length}`,
                                align: 'end',
                                contents: []
                              }
                            ]
                          }
                        ]
                      },
                      {
                        type: 'box',
                        layout: 'horizontal',
                        spacing: 'xs',
                        paddingStart: "0px",
                        contents: [
                          {
                            type: 'filler'
                          },
                          ...(imageReports.length === LINE_LIMITS.MAX_PHOTOS_ROW_REPORT ? imageReports : imageReports.slice(0, LINE_LIMITS.MAX_PHOTOS_ROW_REPORT - 1)).map(report => {
                            return {
                              type: 'box',
                              layout: 'vertical',
                              width: '48px',
                              height: '48px',
                              backgroundColor: '#606060FF',
                              cornerRadius: '5px',
                              action: {
                                type: 'postback',
                                label: KEY.MEDIA_CAROUSEL,
                                displayText: `เปิดภาพจาก ${report.name}`,
                                data: `mode=${KEY.MEDIA_CAROUSEL}&reportId=${report.id}&missionId=${mission.missionId}`
                              },
                              contents: [
                                {
                                  type: 'image',
                                  url: report.thumbnailUrl,
                                  aspectRatio: '1:1',
                                  aspectMode: 'cover'
                                }
                              ]
                            }
                          }),
                          ...imageReports.length > LINE_LIMITS.MAX_PHOTOS_ROW_REPORT ? [{
                            type: 'box',
                            layout: 'vertical',
                            width: '42px',
                            height: '48px',
                            borderWidth: '1px',
                            borderColor: this.theme.primaryDarkColor,
                            cornerRadius: '5px',
                            action: {
                              type: 'postback',
                              label: KEY.MEDIA_CAROUSEL,
                              displayText: 'ภาพทั้งหมด',
                              data: `mode=${KEY.MEDIA_CAROUSEL}&missionId=${mission.missionId}`
                            },
                            contents: [
                              {
                                type: 'text',
                                text: `+${reports.filter(report => report.contentType !== 'string').length - LINE_LIMITS.MAX_PHOTOS_ROW_REPORT + 1}`,
                                align: 'center',
                                gravity: 'bottom',
                                contents: []
                              }
                            ]
                          }] : []
                        ]
                      },
                      ...mission.supplies && mission.supplies.length > 0 ? [{
                        type: 'box',
                        layout: 'horizontal',
                        spacing: 'md',
                        contents: [
                          {
                            type: 'text',
                            text: 'ยอดพัสดุสำหรับภารกิจ',
                            size: 'xxs',
                            contents: []
                          }
                        ]
                      }, ...mission.supplies.map(supply => {

                        let supplyBalance = supplies.find(s => s.supplyId === supply.supplyId).balance
                        console.log(supplyBalance);
                        let percent = supplyBalance == 0 ? 0 : 100*(supply.amount / (Number(supply.amount) + Number(supplyBalance))).toFixed(2)
                        console.log(percent);
                        return {
                          type: 'box',
                          layout: 'vertical',
                          spacing: 'none',
                          margin: 'none',
                          paddingAll: '0px',
                          paddingStart: '5px',
                          paddingEnd: '5px',
                          borderWidth: '1px',
                          backgroundColor: '#FFFFFFFF',
                          borderColor: '#C0C0C0FF',
                          contents: [
                            {
                              type: 'box',
                              layout: 'horizontal',
                              contents: [
                                {
                                  type: 'text',
                                  flex: 3,
                                  text: supply.supplyName,
                                  align: 'start',
                                  contents: []
                                },{
                                  type: 'text',
                                  flex: 1,
                                  text: Number(supply.amount) > 0 ? `${supply.amount} EA` : '-',
                                  size: 'xs',
                                  align: 'end',
                                  contents: []
                                }
                              ]
                            },
                            {
                              type: 'box',
                              layout: 'horizontal',
                              spacing: 'xs',
                              contents: [
                              {
                                type: 'text',
                                flex: 3,
                                text: `[${supply.sender} > ${supply.reciever}]`,
                                size: 'xs',
                                color: colors.lightgrey,
                                align: 'start',
                                contents: []
                              },{
                                type: 'text',
                                flex: 1,
                                text: `[${supply.logType}]`,
                                size: 'xxs',
                                color: this.theme.secondaryLightColor,
                                align: 'end',
                                contents: []
                              }]
                            },
                            {
                              type: 'box',
                              layout: 'vertical',
                              width: `${percent}%`,
                              height: '4px',
                              backgroundColor: '#000000FF',
                              contents: [
                                {
                                  type: 'filler'
                                }
                              ]
                            }
                          ]
                        }
                      })] : [
                      //   {
                      //   type: 'text',
                      //   size: 'xxs',
                      //   text: 'ไม่มี',
                      //   color: colors.red,
                      //   contents: []
                      // }
                    ]
                    ]
                  },
                  footer: {
                    type: 'box',
                    layout: 'horizontal',
                    height: '10px',
                    backgroundColor: '#D6E5FFFF',
                    contents: [
                      {
                        type: 'box',
                        layout: 'vertical',
                        contents: [
                          {
                            type: 'filler'
                          }
                        ]
                      }
                    ]
                  }
                }
              ] : [],
              ...reports.slice(start, end).map(report => this.reportPayload(report, mission).contents)
            ]
          }
        }]

        if (optionsPayload) { payloads.push(optionsPayload) }
        return payloads
      }
      else {
          return Flex.messagePayload('ไม่พบผู้ใช้')
      }
    }

    mediaBubble(report) {
        return {
            type: "flex",
            altText: `${report.name || 'ภาพหรือรายละเอียดรายงาน'}`,
            contents : {
                type: 'bubble',
                hero: {
                  type: 'image',
                  url: report.imgUrl,
                  size: 'full',
                  aspectRatio: '1:1',
                  aspectMode: 'cover',
                  action: {
                      type: 'uri',
                      label: "⇩", // 💾
                      uri: report.fullImageUrl//displayImage.replace('http://localhost/', PUBLIC_HOST)
                  }
                },
                body: {
                  type: 'box',
                  layout: 'vertical',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'text',
                      text: `📍​ ${report.name}`,
                      weight: 'bold',
                      size: 'xs',
                      align: 'center',
                      wrap: true,
                      action: {
                          type: 'uri',
                          label: "maps",
                          uri: googleMapsUrl({
                            lat: report.lat,
                            lon: report.lon
                          }, 'direction')
                      },
                      contents: []
                    }
                  ]
                },
                footer: {
                  type: 'box',
                  layout: 'vertical',
                  spacing: 'sm',
                  contents: [
                    {
                      type: 'button',
                      action: {
                        type: 'postback',
                        label: 'ลบ',
                        displayText: 'ลบ',
                        data: `mode=${KEY.REPORT}&op=del&reportId=${report.id}`
                      },

                      style: 'link',
                      color: '#FF0000FF',
                      height: 'sm'
                    }
                  ]
                }
              }
        }
    }

    mediaCarousel(reports, page) {


      let pageNumber = Number(page || 0)
      const start = pageNumber * (LINE_LIMITS.QRP_OPTIONS_ITEMS);
      const end = Math.min((pageNumber + 1) * (LINE_LIMITS.QRP_OPTIONS_ITEMS), reports.length);

      let text = 'กดปุ่มเพื่อดูเพิ่มเติมหรือย้อนกลับ'
      let optionsPayload
      if (reports.length / LINE_LIMITS.QRP_OPTIONS_ITEMS > 1) {
        optionsPayload = Flex.quickReply(text, {});
        optionsPayload.text = `${text}${reports.length / LINE_LIMITS.QRP_OPTIONS_ITEMS > 1 ? `\n[กำลังแสดง ${start + 1}-${end} จาก ${reports.length}]` : ''}`;

        let missionId = reports[0].missionId
        // return optionsPayload;
        if (pageNumber > 0) {
          //  display previous
          let data = `mode=${KEY.MEDIA_CAROUSEL}&page=${pageNumber - 1}&missionId=${missionId}`
          optionsPayload.quickReply.items.push(this.navigatorActionQuickReplyItem(KEY.PREVIOUS.mode, data, "ย้อนกลับ"));
        }
        let data = `mode=${KEY.MEDIA_CAROUSEL}&page=${pageNumber + 1}&missionId=${missionId}`
        if (end < reports.length) optionsPayload.quickReply.items.push(this.navigatorActionQuickReplyItem(KEY.NEXT.mode, data, "หน้าถัดไป"));
      }
          return [{
              type: "flex",
              altText: `ภาพหรือรายละเอียดภารกิจทั้งหมด รวม ${reports.length} รายงาน`,
              contents : {
                  type: 'carousel',
                  contents: reports.slice(start, end)
                    .map(report => this.mediaBubble(report).contents)
                }

          }, ...optionsPayload ? [optionsPayload] : []]
      }

    optionsQuickReply(array, page, mode, text, field) {

      let prefixOptions = [];
      let suffixOptions = [];

      let optionsPayload = Flex.quickReply(text, {});

      const pageNumber = Number(page);
      console.log(pageNumber);

      //if length of assignees = 0
      // if (pageNumber == 0) prefixOptions.push(this.skipQuickReplyItem(mode));
      prefixOptions.push(this.cancelQuickReplyItem(mode));

      if (pageNumber > 0) {
          //  display previous
          prefixOptions.push(this.navigatorQuickReplyItem(mode, KEY.PREVIOUS.mode, pageNumber));
      }
      const start = pageNumber * (LINE_LIMITS.QRP_OPTIONS_ITEMS);
      var end = Math.min((pageNumber + 1) * (LINE_LIMITS.QRP_OPTIONS_ITEMS), array.length);

      // display next
      if (end < array.length) suffixOptions.push(this.navigatorQuickReplyItem(mode, KEY.NEXT.mode, pageNumber));

      optionsPayload.text = `${text}${array.length / LINE_LIMITS.QRP_OPTIONS_ITEMS > 1 ? `\n[กำลังแสดง ${start + 1}-${end} จาก ${array.length}]` : ''}`;

      let items = array.slice(start, end).map(item => {

          return {
              type: 'action',
              // imageUrl: assignedUsers.includes(profile.userId) ? icons.remove : profile.pictureUrl,
              action: {
                  type: 'postback',
                  label: item,
                  displayText: item,
                  data: `mode=${mode}&userId=${this.account.userId}&${field}=${item}`
              }
          };
      });
      optionsPayload.quickReply.items = [...prefixOptions, ...items, ...suffixOptions].slice(0, LINE_LIMITS.MAX_QRP + 1);
      return optionsPayload;
  }

  navigatorQuickReplyItem(mode, navMode, currentPage, displayText) {
      let label = navMode == KEY.PREVIOUS.mode ? KEY.PREVIOUS.abbr['th'] : KEY.NEXT.abbr['th'];
      return {
          type: 'action',
          action: {
              type: 'postback',
              label: label,
              displayText: displayText || label,
              data: `mode=${mode}&userId=${this.account.userId}&page=${navMode === KEY.PREVIOUS.mode ? currentPage - 1 : currentPage + 1}`
          }
      }
  }

  navigatorActionQuickReplyItem(navMode, data, displayText) {
    let label = navMode == KEY.PREVIOUS.mode ? KEY.PREVIOUS.abbr['th'] : KEY.NEXT.abbr['th'];
    return {
        type: 'action',
        action: {
            type: 'postback',
            label: label,
            displayText: displayText || label,
            data: data
        }
    }
}

  okQuickReplyItem(mode, displayText) {
      return {
          type: 'action',
          action: {
              type: 'postback',
              label: 'OK',
              displayText: displayText || "OK",
              data: `mode=${mode}&userId=${this.account.userId}&ok=true`
          }
      }
  }

  doneQuickReplyItem(mode, displayText) {
      return {
          type: 'action',
          action: {
              type: 'postback',
              label: 'เสร็จ',
              displayText: displayText || "เสร็จ",
              data: `mode=${mode}&userId=${this.account.userId}&done=true`
          }
      }
  }

  cancelQuickReplyItem(mode, displayText) {
      return {
          type: 'action',
          action: {
              type: 'postback',
              label: 'ยกเลิก',
              displayText: displayText || "ยกเลิก",
              data: `mode=${mode}&userId=${this.account.userId}&cancel=true`
              // displayText: 'ไม่ใช่/ยกเลิก'
          }
      }
  }

  skipQuickReplyItem(mode, displayText) {
      return {
          type: 'action',
          action: {
              type: 'postback',
              label: 'ข้าม',
              displayText: displayText || "ข้าม",
              data: `mode=${mode}&skip=true`
              // displayText: 'ไม่ใช่/ยกเลิก'
          }
      }
  }



}

module.exports = Flex