// ================================================
// 한빛 기업교육페이지 GA4 데이터 프록시
// Google Apps Script에 붙여넣고 "웹 앱으로 배포"
// ================================================

var PROPERTY_ID = '327715815'; // www.hanbit.co.kr - GA4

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

    var result = {
      updated: new Date().toISOString(),
      periods: {
        '오늘': fetchGA4(today.start, today.end),
        '어제': fetchGA4(yesterday.start, yesterday.end),
        '최근 7일': fetchGA4(last7.start, last7.end),
        '최근 30일': fetchGA4(last30.start, last30.end),
      },
      downloads: {
        '오늘': fetchDownloadDetail(today.start, today.end),
        '어제': fetchDownloadDetail(yesterday.start, yesterday.end),
        '최근 7일': fetchDownloadDetail(last7.start, last7.end),
        '최근 30일': fetchDownloadDetail(last30.start, last30.end),
      },
      traffic: {
        '오늘': fetchTrafficSources(today.start, today.end),
        '어제': fetchTrafficSources(yesterday.start, yesterday.end),
        '최근 7일': fetchTrafficSources(last7.start, last7.end),
        '최근 30일': fetchTrafficSources(last30.start, last30.end),
      },
      devices: {
        '오늘': fetchDevices(today.start, today.end),
        '어제': fetchDevices(yesterday.start, yesterday.end),
        '최근 7일': fetchDevices(last7.start, last7.end),
        '최근 30일': fetchDevices(last30.start, last30.end),
      },
      daily: fetchDaily()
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
    limit: 20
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
    limit: 20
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
    limit: 20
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
