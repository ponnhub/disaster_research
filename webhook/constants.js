
const { join } = require("path");

const postbackFilledIn = ({text, filledInText, label, data, displayingText}) => {
    return {
        type: 'action',
        action: {
            type: 'postback',
            label: label || text,
            data: data || 'openKeyboard=true',
            ...displayingText ? { displayText: text } : { text: text },
            inputOption: 'openKeyboard',
            ... filledInText ? {fillInText: filledInText} : {}
          }
    }
  }
const KEY = {
    REGISTER: 'ลงทะเบียน',
    LABEL_START_TRANSLATION: 'Start Translation',
    LABEL_STOP_TRANSLATION: 'Stop Translation',
    START_TRANSLATION: 'translationOn',
    STOP_TRANSLATION: 'translationOff',
    PREFERRED_LANG: 'preferedLang',
    MENU_TH: 'เมนู',
    MENU: 'menu',
    NOTIFY_GROUP: 'notifygroup',

    CONFIG_GROUP: 'configgroup',
    CONFIG_GROUP_LABEL: 'ตั้งค่ากลุ่ม',

    ASSIGN_USERS: 'assignuser',
    ASSIGN_USERS_LABEL: 'กำหนดสิทธิ์ผู้ใช้',

    ASSIGN_DO_VIEWERS: 'assignviewer',
    ASSIGN_DO_VIEWERS_LABEL: 'ผบช.',

    ASSIGN_SQN_ADMINS: 'assignsqnadmin',
    ASSIGN_SQN_ADMINS_LABEL: 'Admin ของฝูง',

    ASSIGN_SQN_EDITOR: 'assignsqneditor',
    ASSIGN_SQN_EDITOR_LABEL: 'Editor ของฝูง',

    ASSIGN_DO_ADMINS: 'assigndoadmin',
    ASSIGN_DO_ADMINS_LABEL: 'Admin ของกรม',

    ASSIGN_SQN_PILOTS: 'assignsqnpilot',
    ASSIGN_SQN_PILOTS_LABEL: 'นักบิน',


    ADD_REPORT: 'addreport',
    TEXT_ADD_REPORT: 'add report',
    ADD_REPORT_LABEL: 'เพิ่มผลการฝึก',

    EDIT_REPORT: 'editreport',
    DELETE_RERORT: 'deletereport',

    EDIT_SIM: 'editsim',
    TEXT_EDIT_SIM: 'Edit SIM',
    EDIT_SIM_LABEL: 'เพิ่ม/เลือก SIM',

    ATTACH_FILE: 'attachfile',
    TEXT_ATTACH_FILE: 'attach file',
    ATTACH_FILE_LABEL: 'แนบไฟล์',
    
    EDIT_COURSE: 'editcourse',
    USER_TEXT_EDIT_COURSE: 'Edit course',
    EDIT_COURSE_LABEL: 'เพิ่ม/เลือกหลักสูตร',

    EDIT_STARTDATE: 'editstartdate',
    EDIT_STARTDATE_LABEL: 'แก้ไขวันเริ่ม',

    EDIT_ENDDATE: 'editenddate',
    EDIT_ENDDATE_LABEL: 'แก้ไขวันสิ้นสุด',

    EDIT_LOCATION: 'editlocation',
    EDIT_LOCATION_LABEL: 'แก้ไขสถานที่',

    EDIT_TACTICS: 'edittactics',
    EDIT_TACTICS_LOOP: 'edittacticsloop',

    EDIT_SUBTACTICS: 'editsubtactics',
    EDIT_SUBTACTICS_LABEL: 'แก้ไขคะแนน',

    USER_TEXT_VIEW_REPORTS: 'view reports',

    USER_REGISTER: 'register',
    USER_REGISTER_LABEL: 'ลงทะเบียนใช้งาน',

    USER_VIEW_PROFILE: 'viewprofile',
    USER_TEXT_VIEW_PROFILE: 'view profile',
    USER_VIEW_PROFILE_LABEL: 'ดูโปรไฟล์',

    USER_EDIT_PROFILE: 'editprofile',
    USER_TEXT_EDIT_PROFILE: 'edit profile',
    USER_EDIT_PROFILE_LABEL: 'แก้ไขโปรไฟล์',

    USER_EDIT_PROFILE_PICTURE: 'editprofilepicture',
    USER_EDIT_PROFILE_PICTURE_LABEL: '📸 ภาพโปรไฟล์',

    USER_EDIT_PROFILE_RANK: 'editprofilerank',
    USER_EDIT_PROFILE_RANK_LABEL: '💂🏼‍♂️ ยศ',

    USER_EDIT_PROFILE_FIRSTNAME: 'editprofilefirstname',
    USER_EDIT_PROFILE_FIRSTNAME_LABEL: '🔤 ชื่อ',

    USER_EDIT_PROFILE_SURNAME: 'editprofilesurname',
    USER_EDIT_PROFILE_SURNAME_LABEL: '🔤 นามสกุล',

    USER_EDIT_PROFILE_EMAIL: 'editprofileemail',
    USER_EDIT_PROFILE_EMAIL_LABEL: '✉️ อีเมล',

    USER_EDIT_PROFILE_SQN: 'editprofilesqn',
    USER_EDIT_PROFILE_SQN_LABEL: '⃝ ฝูงที่สังกัด',

    USER_EDIT_PROFILE_TYPES: 'editprofiletypes',
    USER_EDIT_PROFILE_TYPES_LABEL: '🎫 แบบเครื่อง',

    USER_EDIT_PROFILE_PICTURE: 'editprofilepicture',
    USER_EDIT_PROFILE_PICTURE_LABEL: '🖼 แก้ไขรูปโปรไฟล์',

    VIEW_PROFILES_SQN: 'viewsqnprofiles',
    VIEW_PROFILES_SQN_LABEL: 'ดูโปรไฟล์สังกัดฝูง',

    VIEW_LIFF: 'web view',
    VIEW_LIFF_LABEL: 'เปิดเว็บ',

    VIEW_SUBMITTED_REPORTS_SQN: 'viewsqnreports',
    VIEW_SUBMITTED_REPORTS_SQN_LABEL: 'ดูรายงานผล SIM ของฝูง',

    MISSION: 'mission',
    MISSION_LABEL: 'ภารกิจ',


    MISSION_LIST: 'missionslist',
    MISSION_LIST_LABEL: 'ดูภารกิจ',

    REPORT: 'report',
    REPORT_LABEL : 'รายงาน',

    MEDIA_CAROUSEL: 'mediaCarousel',

    SUBMIT_REPORT: 'submitreport',

    ASSIGN_USER_PRESSED: 'assignuserpressed',

    USER_MENU_LABEL: 'เปิดเมนูผู้ใช้',

    ADD_SQN_LOGO_LABEL: 'แก้ไขโลโก้',
    ADD_SQN_LOGO: 'addsqnlogo',
    ADD_SQN_NAME_LABEL: 'แก้ไขชื่อฝูง',
    ADD_SQN_NAME: 'addsqnname',
    OPEN_GROUP_MENU: 'opengroupmenu',
    OPEN_USER_MENU: 'openusermenu',
    OPEN_EDITOR_MENU: 'openeditormenu',
    PICKDATE: 'pickdate',
    PICKTIME: 'picktime',
    CONFIRM: 'confirm',
    JOIN: 'join',
    FOLLOW: 'follow',

    PREVIOUS: {
        mode: 'previous',
        en: '⬅️ previous',
        th: '⬅️ ก่อนหน้า',
        abbr: {
            en: '⬅️',
            th: '⬅️'
        }
    },
    NEXT: {
        mode: 'next',
        en: 'next ➡️',
        th: 'ถัดไป ➡️',
        abbr: {
            en: '➡️',
            th: '➡️'
        }
    },

    MEMBER_JOINED: 'memberJoined',
    GROUP: 'group',
    ROOM: 'room',
    USER: 'user',
    POSTBACK: 'postback',
    MESSAGE: 'message',
    STICKER: 'sticker',
    TEXT: 'text',
    LOCATION: 'location',
    IMAGE: 'image',
    VIDEO: 'video',
    ranks: [
        'นนอ.', 'ร.ต.', 'ร.ท.', 'ร.อ.', 'น.ต.', 'น.ท.', 'น.อ.', 'น.อ.(พ)', ' พล.อ.ต.', ' พล.อ.ท.', ' พล.อ.อ.'
    ],
    CASEID: 'caseid'
};
const POSTBACK_MODE = {
    PICKDATE: 'pickdate',
    PICKTIME: 'picktime',
    CONFIRM: 'confirm',
};

const ACTIONS = {
    camera: {
        type: 'action',
        action: {
            type: 'camera',
            label: 'ถ่ายภาพ'
        }
    },
    photos: {
        type: 'action',
        action: {
            type: 'cameraRoll',
            label: 'เลือกภาพ'
        }
    },
    openKeyboard: postbackFilledIn({label: '⌨️ ป้อนรายงาน'}),
    webLiveLocation: {
        type: 'action',
        action: {
            type: 'uri',
            label: "🌐 ส่งพิกัด GPS",
            uri: 'https://liff.line.me/1656650625-MyQVbal7'
        }
    }
}

const URLS = {
    LOCATION: "https://disasterrelief.upthehill-tothe.top/disaster/models/linePosition.php",
    LINE_ACCOUNT: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineAccounts.php",
    LINE_GROUP: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineGroups.php",
    MISSION: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineMissions.php",
    REPORT: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineReport.php",
    MISSION_ACCOUNTS: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineAccountsInMission.php",
    GROUP_ACCOUNTS: "https://disasterrelief.upthehill-tothe.top/disaster/models/lineAccountsInGroups.php",    
    SUPPLIES_LOG: "https://disasterrelief.upthehill-tothe.top/disaster/models/suppliesLog.php",
    LIVE_POSITION : "https://disasterrelief.upthehill-tothe.top/disaster/models/linePositionHostory.php"
}

const googleMapsUrl = (location, mode) => {
    switch (mode) {
        case 'direction':            
            return `https://www.google.com/maps/dir/?api=1&${'destination=' + [location.lat, location.lon].join(',')}`
    
        default:
            break;
    }
}

const PUBLIC_HOST = "https://disasterrelief.upthehill-tothe.top"//"https://103.51.224.20/"

const QUERY_MODE = {
    ADD: "add",
    SELECT: "select",
    SELECTFIELDS: "selectByFields",
    DEL: "del",
    UPDATE: "update",
    BALANCE_ALL: "balanceAll",
    SUPPLIES_IN_MISSION: "suppliesInMission"

}

var colors = {
    'black': '#000000',
    'white': '#FFFFFF',
    'red': '#E74C3C',
    'lightblue': '#85C1E9',
    'darkblue': '#1F618D',
    'grey': '#85929E',
    'lightgrey': '#AEB6BF',
    'darkRed': '#B03A2E',
    'green': '#52BE80',
    'darkGreen': '#01A906FF',
    'lightGreen': '#58D68D',
    'darkOrange': '#E67E22',
    'lightOrange': '#F5B041',
    'orange': '#F39C12',
    'yellow': '#F1C40F',
    'lightYellow': '#FBFE8FFF',
    'pink': '#FF86EEFF',
    'lightPink': '#FFCCCCFF',
    'darkGrey': '#34495E',
    dayFgColors: [
        '', '#ffff00', '#ffc0cb', '#008000', '#ffa500', '#00bfff', '#800080', '#ff0000'
    ],
    dayBgColors: [
        '', '#000000', '#000000', '#ffffff', '#000000', '#000000', '#ffffff', '#ffffff'
    ]
};

const THEMES = {
    lightBlue : {
        primaryColor: "#81d4fa",
        primaryLightColor: "#b6ffff",
        primaryDarkColor: "#4ba3c7",
        secondaryColor: "#1565c0",
        secondaryLightColor: "#5e92f3",
        secondaryDarkColor: "#003c8f",
        primaryTextColor: "#000000",
        secondaryTextColor: "#ffffff"
    }
}


const NGROK_URLS = {
    web80 : "https://d349-183-88-78-132.ap.ngrok.io",
    functions5001: "https://51d2-27-55-83-168.ap.ngrok.io "
}

// Forwarding https://163b-14-207-44-194.ap.ngrok.io -> http://localhost:5001                           
// Forwarding https://e6f8-14-207-44-194.ap.ngrok.io -> http://localhost:80                             
                                                                                            

const ASSETS = {
    drcLogoSmall: "https://drclive.upthehill-tothe.top/assets/images/drclogo@0,1x.png",//"https://firebasestorage.googleapis.com/v0/b/airsandbox-32146.appspot.com/o/drclogo_xs.png?alt=media&token=c1975469-6a0a-421a-bca2-dfbbf2b02f66",
    person_icon: "https://drclive.upthehill-tothe.top/assets/images/person-icon.png"

}

// const ASSETS = {
//     drcLogoSmall: "https://sppsim.rtaf.mi.th/drc/static/drclogo@0,1x.png",//"https://firebasestorage.googleapis.com/v0/b/airsandbox-32146.appspot.com/o/drclogo_xs.png?alt=media&token=c1975469-6a0a-421a-bca2-dfbbf2b02f66",
//     person_icon: "https://sppsim.rtaf.mi.th/drc/static/person-icon.png"

// }

const RICHMENUS = {
    REGISTER: "สมัครสมาชิก",
    MISSION_LIST: "ภารกิจ",
    REPORT: "รายงาน",
    SUPPLIES: "ยอดพัสดุ",
    LIVE_POSITION: "แชร์เส้นการเดินทาง",
    UPDATE_PROFILE: 'อัพเดตโปรไฟล์'
}

const LINE_LIMITS = {
    MAX_MESSAGES_PER_PUSH :  5,
    MAX_NUM_CAROUSELS: 8,
    MAX_CARD_BUTTONS: 4,
    EVENTS_NUM_PER_CAROUSEL: 5,
    MAX_QRP: 13,
    QRP_OPTIONS_ITEMS: 10,
    MAX_QRP_LABEL_LIMIT: 20,
    MAX_GROUP_MEMBERS_COUNT: 500,
    MAX_FOLDERS_LINES_CAROUSEL: 10,
    MAX_DRIVE_COLUMN_A_PAGE: 5,
    MAX_PHOTOS_ROW_REPORT : 5
}
const RANKS = [
    'พลฯ',         'พลอาสาสมัคร', 'จ.ต.กองฯ',
    'กห.ป.(ญ)',    'กห.ป.(ช)',   'จ.ต.หญิง',
    'จ.ต.',        'จ.ท.หญิง',    'จ.ท.',
    'จ.อ.หญิง',     'จ.อ.',       'พ.อ.ต.หญิง',
    'พ.อ.ต.',      'พ.อ.ท.หญิง',  'พ.อ.ท.',
    'พ.อ.อ.หญิง',   'พ.อ.อ.',     'พ.อ.อ.(พ) หญิง',
    'พ.อ.อ.(พ)',   'กห.ส.(ญ)',   'กห.ส.(ช)',
    'ร.ต.หญิง',     'ร.ต.',       'ร.ท.หญิง',
    'ร.ท.',        'ร.อ.หญิง',    'ร.อ.',
    'น.ต.หญิง',     'น.ต.',       'น.ท.หญิง',
    'น.ท.',        'น.อ.หญิง',    'น.อ.',
    'น.อ.(พ) หญิง', 'น.อ.(พ)',    'พล.อ.ต.หญิง',
    'พล.อ.ต.',     'พล.อ.ท.หญิง', 'พล.อ.ท.',
    'พล.อ.อ.หญิง',  'พล.อ.อ.',    'พล.อ.อ.*หญิง',
    'พล.อ.อ.*'
  ]

const caseIds = {
    1: '📑 รายงานการปฏิบัติงาน',
    2: '🚨 ขอความช่วยเหลือ',
    3: 'ตอบรับแล้ว'
}
const getImageExtension = (c) => {
    switch (c) {
        case '/':        
            return 'jpg';
        case 'R':            
            return 'gif';
        case 'i':            
            return 'png';
        case 'U':
            return 'webp'            
        default: //A
            return 'mp4';
    }
}

function compare(key, order = 'asc', sortingOrder) {
    return function (a, b) {
        if (!a.hasOwnProperty(key) || !b.hasOwnProperty(key)) 
	    return 0;
		
	const first = (a[key].toLowerCase() in sortingOrder) ? sortingOrder[a[key]] : Number.MAX_SAFE_INTEGER;
	const second = (b[key].toLowerCase() in sortingOrder) ? sortingOrder[b[key]] : Number.MAX_SAFE_INTEGER;
		
	let result = 0;
	if (first < second) 
	    result = -1;
	else if (first > second) 
	    result = 1;
	return (order === 'desc') ? ~result : result
    };
}

/**
* Format bytes as human-readable text.
*
* @param bytes Number of bytes.
* @param si True to use metric (SI) units, aka powers of 1000. False to use
*           binary (IEC), aka powers of 1024.
* @param dp Number of decimal places to display.
*
* @return Formatted string.
*/
const humanFileSize = (bytes, si = true, dp = 1) => {
    const thresh = si ? 1000 : 1024;

    if (Math.abs(bytes) < thresh) {
        return bytes + ' B';
    }

    const units = si ?
        ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'] :
        ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
    let u = -1;
    const r = 10 ** dp;

    do {
        bytes /= thresh;
        ++u;
    } while (Math.round(Math.abs(bytes) * r) / r >= thresh && u < units.length - 1);


    return bytes.toFixed(dp) + ' ' + units[u];
}
module.exports = {
    KEY,
    POSTBACK_MODE,
    ACTIONS,
    URLS,
    QUERY_MODE,
    PUBLIC_HOST,
    THEMES,
    colors,
    ASSETS,
    NGROK_URLS,
    RICHMENUS,
    LINE_LIMITS,
    RANKS,
    caseIds,
    getImageExtension,
    compare,
    humanFileSize,
    googleMapsUrl
}