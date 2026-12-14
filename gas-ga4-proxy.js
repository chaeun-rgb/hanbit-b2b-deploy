// ================================================
// 한빛 기업교육페이지 GA4 데이터 프록시
// Google Apps Script에 붙여넣고 "웹 앱으로 배포"
// ================================================

var PROPERTY_ID = '327715815'; // www.hanbit.co.kr - GA4

// 누적(전체 기간) 조회 시작일. b2b 페이지에 GA4 태그를 붙인 날이다.
// 이보다 앞선 데이터는 아예 존재하지 않는다.
var TAG_START = '2025-08-18';

// 2026-08-21 이전 download_click은 짧은 trackLabel로 수집됨.
// 제출 이벤트의 정식 자료명과 병합하기 위한 별칭 맵.
var NAME_ALIAS = {
  'IT 프롬프트':      'IT프로젝트관리 프롬프트 모음집',
  'PM 프롬프트':      'PM을 위한 프롬프트 모음집',
  'AI 인과추론 실무': 'AI 시대 인과추론 실무 가이드'
};

function canonicalName(name) {
  return NAME_ALIAS[name] || name;
}

function doGet() {
  try {
    var today = getDateRange('today');
    var yesterday = getDateRange('yesterday');
    var last7 = getDateRange('last7');
    var last30 = getDateRange('last30');
    var all = getDateRange('all');

    var result = {
      updated: new Date().toISOString(),
      periods: {
        '오늘': fetchGA4(today.start, today.end),
        '어제': fetchGA4(yesterday.start, yesterday.end),
        '최근 7일': fetchGA4(last7.start, last7.end),
        '최근 30일': fetchGA4(last30.start, last30.end),
        '누적': fetchGA4(all.start, all.end),
      },
      downloads: {
        '오늘': fetchDownloadDetail(today.start, today.end),
        '어제': fetchDownloadDetail(yesterday.start, yesterday.end),
        '최근 7일': fetchDownloadDetail(last7.start, last7.end),
        '최근 30일': fetchDownloadDetail(last30.start, last30.end),
        '누적': fetchDownloadDetail(all.start, all.end),
      },
      traffic: {
        '오늘': fetchTrafficSources(today.start, today.end),
        '어제': fetchTrafficSources(yesterday.start, yesterday.end),
        '최근 7일': fetchTrafficSources(last7.start, last7.end),
        '최근 30일': fetchTrafficSources(last30.start, last30.end),
        '누적': fetchTrafficSources(all.start, all.end),
      },
      devices: {
        '오늘': fetchDevices(today.start, today.end),
        '어제': fetchDevices(yesterday.start, yesterday.end),
        '최근 7일': fetchDevices(last7.start, last7.end),
        '최근 30일': fetchDevices(last30.start, last30.end),
        '누적': fetchDevices(all.start, all.end),
      },
      pages: {
        '오늘': fetchPages(today.start, today.end),
        '어제': fetchPages(yesterday.start, yesterday.end),
        '최근 7일': fetchPages(last7.start, last7.end),
        '최근 30일': fetchPages(last30.start, last30.end),
        '누적': fetchPages(all.start, all.end),
      },
      daily: fetchDailyMerged()
    };

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: e.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function fetchGA4(startDate, endDate) {
  var body = {
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'eventName' }],
    metrics: [
      { name: 'eventCount' },
      { name: 'activeUsers' },
      { name: 'sessions' },
      { name: 'averageSessionDuration' }
    ],
    dimensionFilter: {
      filter: {
        fieldName: 'hostName',
        stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' }
      }
    },
    orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
    limit: 60
  };

  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/'
    + PROPERTY_ID + ':runReport';

  var token = ScriptApp.getOAuthToken();
  var response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  var json = JSON.parse(response.getContentText());
  if (!json.rows) return { kpi: emptyKpi(), rows: [] };

  var rows = json.rows.map(function(r) {
    return {
      name:    r.dimensionValues[0].value,
      events:  parseInt(r.metricValues[0].value) || 0,
      users:   parseInt(r.metricValues[1].value) || 0,
      sessions:parseInt(r.metricValues[2].value) || 0,
      avgTime: Math.round(parseFloat(r.metricValues[3].value) || 0)
    };
  });

  // KPI 집계 (page_view + pageview 합산 방지 — page_view만 사용)
  var totalEvents = rows.reduce(function(s, r) { return s + r.events; }, 0);
  var maxUsers    = Math.max.apply(null, rows.map(function(r) { return r.users; }));
  var maxSessions = Math.max.apply(null, rows.map(function(r) { return r.sessions; }));
  var engaged     = rows.find(function(r) { return r.name === 'user_engagement'; });
  var avgTime     = engaged ? engaged.avgTime : 0;

  return {
    kpi: {
      events:   totalEvents,
      users:    maxUsers,
      sessions: maxSessions,
      avgTime:  avgTime
    },
    rows: rows
  };
}

function fetchDaily() {
  var body = {
    dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
    dimensions: [{ name: 'date' }],
    metrics: [
      { name: 'eventCount' },
      { name: 'activeUsers' },
      { name: 'sessions' }
    ],
    dimensionFilter: {
      filter: {
        fieldName: 'hostName',
        stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' }
      }
    },
    orderBys: [{ dimension: { dimensionName: 'date' }, desc: false }]
  };

  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/'
    + PROPERTY_ID + ':runReport';

  var token = ScriptApp.getOAuthToken();
  var response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });

  var json = JSON.parse(response.getContentText());
  if (!json.rows) return [];

  return json.rows.map(function(r) {
    var raw = r.dimensionValues[0].value; // YYYYMMDD
    var label = raw.slice(4,6) + '월 ' + raw.slice(6,8) + '일';
    return {
      date:     label,
      events:   parseInt(r.metricValues[0].value) || 0,
      users:    parseInt(r.metricValues[1].value) || 0,
      sessions: parseInt(r.metricValues[2].value) || 0
    };
  });
}

function getDateRange(period) {
  switch (period) {
    case 'today':     return { start: 'today',     end: 'today' };
    case 'yesterday': return { start: 'yesterday', end: 'yesterday' };
    case 'last7':     return { start: '6daysAgo',  end: 'today' };
    case 'last30':    return { start: '29daysAgo', end: 'today' };
    case 'all':       return { start: TAG_START,   end: 'today' };
  }
}

function emptyKpi() {
  return { events: 0, users: 0, sessions: 0, avgTime: 0 };
}

function fetchTrafficSources(startDate, endDate) {
  var body = {
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'sessionDefaultChannelGroup' }],
    metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
    dimensionFilter: {
      filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } }
    },
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    limit: 10
  };
  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/' + PROPERTY_ID + ':runReport';
  var token = ScriptApp.getOAuthToken();
  var response = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body), muteHttpExceptions: true
  });
  var json = JSON.parse(response.getContentText());
  if (!json.rows) return [];
  return json.rows.map(function(r) {
    return {
      channel: r.dimensionValues[0].value,
      sessions: parseInt(r.metricValues[0].value) || 0,
      users: parseInt(r.metricValues[1].value) || 0
    };
  });
}

function fetchDevices(startDate, endDate) {
  var body = {
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'deviceCategory' }],
    metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
    dimensionFilter: {
      filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } }
    },
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }]
  };
  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/' + PROPERTY_ID + ':runReport';
  var token = ScriptApp.getOAuthToken();
  var response = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify(body), muteHttpExceptions: true
  });
  var json = JSON.parse(response.getContentText());
  if (!json.rows) return [];
  return json.rows.map(function(r) {
    return {
      device: r.dimensionValues[0].value,
      sessions: parseInt(r.metricValues[0].value) || 0,
      users: parseInt(r.metricValues[1].value) || 0
    };
  });
}

function fetchDownloadDetail(startDate, endDate) {
  // 클릭 (resource 파라미터)
  var clickBody = {
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'customEvent:resource' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      andGroup: {
        expressions: [
          { filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } } },
          { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'download_click' } } }
        ]
      }
    },
    orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
    limit: 60
  };

  // 폼 제출 (resource_name 파라미터)
  var submitBody = {
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'customEvent:resource_name' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      andGroup: {
        expressions: [
          { filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } } },
          { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'download_submit' } } }
        ]
      }
    },
    orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
    limit: 60
  };

  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/' + PROPERTY_ID + ':runReport';
  var token = ScriptApp.getOAuthToken();
  var opts = { method: 'post', contentType: 'application/json', headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true };

  var clickRes = JSON.parse(UrlFetchApp.fetch(url, Object.assign({}, opts, { payload: JSON.stringify(clickBody) })).getContentText());
  var submitRes = JSON.parse(UrlFetchApp.fetch(url, Object.assign({}, opts, { payload: JSON.stringify(submitBody) })).getContentText());

  // 별칭을 정식 자료명으로 통일해 합산 (여러 원본 이름 → 한 자료)
  function tally(res) {
    var out = {};
    if (!res.rows) return out;
    res.rows.forEach(function(r) {
      var raw = r.dimensionValues[0].value;
      if (!raw || raw === '(not set)') return;
      var name = canonicalName(raw);
      out[name] = (out[name] || 0) + (parseInt(r.metricValues[0].value) || 0);
    });
    return out;
  }

  var clicks  = tally(clickRes);
  var submits = tally(submitRes);

  var allNames = {};
  Object.keys(clicks).forEach(function(k) { allNames[k] = true; });
  Object.keys(submits).forEach(function(k) { allNames[k] = true; });

  var rows = Object.keys(allNames).map(function(name) {
    var c = clicks[name] || 0;
    var s = submits[name] || 0;
    return { name: name, clicks: c, submits: s, cvr: c > 0 ? Math.round(s / c * 100) : null };
  }).sort(function(a, b) { return (b.clicks + b.submits) - (a.clicks + a.submits); });

  return rows;
}


/* ================================================
   2026-10 추가분
   - 페이지별 지표 (사이트를 6페이지로 쪼갠 뒤 어느 페이지가 읽히는지 보려고)
   - 일별 전환 (광고 집행일과 다운로드·상담의 관계를 보려고)
   ================================================ */

function runReport(body) {
  var url = 'https://analyticsdata.googleapis.com/v1beta/properties/' + PROPERTY_ID + ':runReport';
  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify(body),
    muteHttpExceptions: true
  });
  return JSON.parse(res.getContentText());
}

// /online 과 /online.html 이 따로 집계되므로 하나로 합친다
function normPath(p) {
  if (!p) return '/';
  var s = String(p).split('?')[0].split('#')[0].replace(/\.html$/, '');
  if (s.length > 1) s = s.replace(/\/+$/, '');
  return s || '/';
}

function fetchPages(startDate, endDate) {
  var json = runReport({
    dateRanges: [{ startDate: startDate, endDate: endDate }],
    dimensions: [{ name: 'pagePath' }],
    metrics: [
      { name: 'screenPageViews' },
      { name: 'activeUsers' },
      { name: 'userEngagementDuration' }
    ],
    dimensionFilter: {
      filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } }
    },
    orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
    limit: 50
  });
  if (!json.rows) return [];

  var acc = {};
  json.rows.forEach(function (r) {
    var path = normPath(r.dimensionValues[0].value);
    if (!acc[path]) acc[path] = { path: path, views: 0, users: 0, dur: 0 };
    acc[path].views += parseInt(r.metricValues[0].value) || 0;
    acc[path].users += parseInt(r.metricValues[1].value) || 0;
    acc[path].dur   += parseFloat(r.metricValues[2].value) || 0;
  });

  return Object.keys(acc).map(function (k) {
    var a = acc[k];
    return { path: a.path, views: a.views, users: a.users, avgTime: a.users > 0 ? Math.round(a.dur / a.users) : 0 };
  }).sort(function (x, y) { return y.views - x.views; }).slice(0, 12);
}

var CONV_EVENTS = ['download_click', 'download_submit', 'consult_modal_open', 'consult_submit'];

function fetchDailyMerged() {
  var base = fetchDaily();
  var json = runReport({
    dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
    dimensions: [{ name: 'date' }, { name: 'eventName' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      andGroup: {
        expressions: [
          { filter: { fieldName: 'hostName', stringFilter: { matchType: 'CONTAINS', value: 'b2b.hanbit.co.kr' } } },
          { filter: { fieldName: 'eventName', inListFilter: { values: CONV_EVENTS } } }
        ]
      }
    },
    limit: 500
  });

  var map = {};
  (json.rows || []).forEach(function (r) {
    var raw = r.dimensionValues[0].value;
    var label = raw.slice(4, 6) + '월 ' + raw.slice(6, 8) + '일';
    var ev = r.dimensionValues[1].value;
    if (!map[label]) map[label] = {};
    map[label][ev] = (map[label][ev] || 0) + (parseInt(r.metricValues[0].value) || 0);
  });

  return base.map(function (d) {
    var x = map[d.date] || {};
    d.dlClick  = x['download_click'] || 0;
    d.dlSubmit = x['download_submit'] || 0;
    d.csOpen   = x['consult_modal_open'] || 0;
    d.csSubmit = x['consult_submit'] || 0;
    return d;
  });
}
