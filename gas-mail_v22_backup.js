const DOWNLOAD_LINKS = {
    'IT프로젝트관리 프롬프트 모음집': 'https://drive.google.com/file/d/1TO6afZDbhvpPAR2Jmxo5UWAuC9LsWCZA/view?usp=sharing',    'PM을 위한 프롬프트 모음집':      'https://drive.google.com/file/d/1NJ_d0VVfkfLVWqNemnxfB1AzYHT3XDmG/view?usp=sharing',
  'AI 시대 인과추론 실무 가이드':   'https://drive.google.com/file/d/13JRb9DutfXqOrDc5Q8PpSkqUOcx7jfXZ/view?usp=drive_link',
  'Meta 현직자에게 배우는 Claude Code 무료 이북': 'https://drive.google.com/file/d/1Ppvkxov3RHzwwFH9DyJ0dpfaIe6X-bAc/view',
};

const ADMIN_EMAIL  = 'chaeun@hanbit.co.kr';
const SENDER_EMAIL = 'partners@hanbit.co.kr';

/* === 자료 신청자 공통 쿠폰 ===
   code를 ''로 비우면 모든 메일에서 쿠폰 블록이 자동으로 사라짐 */
const COUPON_URL = 'https://www.hanbit.co.kr/my/shopping?tab=coupon';

// 기본 쿠폰 — 무료 자료와 소개서 9종에 붙는다
const COUPON = {
  code:    'HBBIZ10000',
  url:     COUPON_URL,
  expires: '2026년 12월 31일',
  title:   '한빛+ 강의를 <span style="color:#b45309">1만원</span> 할인해드려요',
  desc:    '자료를 신청해 주셔서 감사합니다.<br/>회사 도입을 검토하시기 전에 강의를 직접 경험해 보실 수 있도록,<br/>' +
           '한빛+ 강의 <strong style="color:#78350f">1만원 수강 쿠폰</strong>을 함께 보내드립니다.',
};

// 무료 수강 쿠폰 — 소개서 10·11번 전용.
// 코드가 하나라 두 과정 모두에 쓸 수 있다. 문구도 그렇게 적어야 사실과 맞는다.
const COUPON_FREE = {
  code:    'HBBIZFREE',
  url:     COUPON_URL,
  expires: '2026년 12월 31일',
  title:   '아래 두 과정, <span style="color:#b45309">무료로</span> 들어보세요',
  desc:    '소개서만으로는 판단하기 어려우시죠.<br/>도입을 검토하시기 전에 강의를 직접 들어보실 수 있도록,<br/>' +
           '<strong style="color:#78350f">무료 수강 쿠폰</strong>을 함께 보내드립니다.' +
           '<span style="display:block;margin-top:12px;padding-top:12px;border-top:1px solid #f3dfae;font-size:13px;color:#78350f">' +
             '· 노코드로 직접 만드는 AI 에이전트<br/>· 클로드가 다 해줌' +
           '</span>' +
           '<span style="display:block;margin-top:8px;color:#a16207;font-size:12.5px">※ 본 쿠폰은 위 두 과정에 한해 사용하실 수 있습니다.</span>',
};

// 자료명별 쿠폰 덮어쓰기. 여기 없는 자료는 COUPON을 그대로 쓴다.
const COUPON_BY_RESOURCE = {
  '노코드로 직접 만드는 AI 에이전트': COUPON_FREE,
  '클로드가 다 해줌':               COUPON_FREE,
};

/* === 과정 소개서 9종 (2026-09 추가) ===
   키는 b2b 페이지 BROCHURES의 name과 정확히 일치해야 함 */
const BROCHURE_IDS = {
  'Meta 현직자에게 배우는 Claude Code로 생산성 10배 만들기': '1mOqEau8PHgK84rcoPeRuF95S6OPwimyt',
  'KBS AI 크리에이터의 브랜드 톤을 살리는 AI 콘텐츠 제작': '1q1ThT6hPQU72vLTqiJiyaVEqM5p4pVVu',
  'n8n으로 시작하는 노코드 AI 자동화': '1ibvykgruRALKuFWUrK94zi1_wBtQkblr',
  '데이터 실무자의 사고력 강화 AI 인과추론 실무': '1FZSfWc-MH5bRZRXg3GewjKXaeHGnhaQ1',
  'OpenClaw 스타일 AI Agent 보안 관제 시스템 만들기': '1JOPMYhpARh2UlqlZiUl0bBaIamnuCCJv',
  '일 잘하는 사람은 이렇게 챗GPT를 씁니다': '1CydHb_NSdGP2Bgz-mtYCK6tLkQ-vsz2C',
  '누구나 아는 나만 모르는 챗GPT&제미나이 by 누나IT': '1B6mo8VgmfXiGE4a6FtpyC1vnpI8_zqVJ',
  '혼자 공부하는 바이브 코딩 with 클로드 코드': '1qHjN6Qw6yHglHuzMUXh_HgXrTuxbbfFS',
  '핸즈온 바이브 코딩: 패키지': '16qNdOrtRwm490AqBwBXfBelQDSk5TBES',
  // 값이 배열이면 메일에 링크를 여러 개 보낸다 (온라인 + 오프라인 1일/2일)
  '노코드로 직접 만드는 AI 에이전트': [
    { label: '온라인 과정 소개서',      id: '14CoqlO0RUs_ag6p1Z0xhMCtjBbPgRONU' },
    { label: '오프라인 1일 과정 소개서', id: '1TZb2qgodGb5UEazgfVrWEpgurXm8ERax' },
    { label: '오프라인 2일 과정 소개서', id: '1mCuefnQE5c-QfBTQ5m_B9J3uP0ofN45s' }
  ],
  '클로드가 다 해줌': [
    { label: '온라인 과정 소개서',      id: '1raP--16IqFXrZsaN8Vq_0VPdDxaugVJf' },
    { label: '오프라인 1일 과정 소개서', id: '18t0rgyV3Ds3DleRFxP9xAtAstbWooO-x' },
    { label: '오프라인 2일 과정 소개서', id: '1A5gXPH6HE_50GzcI98gY8ecg1-cs9KQ3' }
  ],
};

// 파일이 여러 개인 자료만 EXTRAS에 담는다. DOWNLOAD_LINKS에는 첫 파일을 그대로 넣어
// 기존 9종 발송 경로는 손대지 않는다.
var DOWNLOAD_EXTRAS = {};
Object.keys(BROCHURE_IDS).forEach(function (name) {
  var raw = BROCHURE_IDS[name];
  var items = Array.isArray(raw) ? raw : [raw];
  var urls = items.map(function (it) {
    var id = (typeof it === 'string') ? it : it.id;
    var label = (typeof it === 'string') ? '' : (it.label || '');
    return { label: label, url: 'https://drive.google.com/file/d/' + id + '/view' };
  });
  DOWNLOAD_LINKS[name] = urls[0].url;
  if (urls.length > 1) DOWNLOAD_EXTRAS[name] = urls;
});



function doGet(e) {
  try {
    const p  = e.parameter;
        const ss = SpreadsheetApp.getActiveSpreadsheet()

    
        if (p.type === 'analytics') {
                let aSheet = ss.getSheetByName('Analytics');
                      if (!aSheet) {
                                aSheet = ss.insertSheet('Analytics');
                                        aSheet.appendRow(['timestamp','session_id','event','device','referrer','extra']);
                                                aSheet.setFrozenRows(1);
                                                      }
                                                            aSheet.appendRow([p.timestamp||new Date().toISOString(),p.session_id||'',p.event||'',p.device||'',p.referrer||'',p.extra||'']);
                                                                  return ContentService.createTextOutput(JSON.stringify({status:'ok'})).setMimeType(ContentService.MimeType.JSON);
                                                                      }let sheetName;
    if (p.type === '상담신청') {
      sheetName = '상담신청';
    } else if (p.interest === 'IT프로젝트관리 프롬프트 모음집') {
      sheetName = 'IT프로젝트관리';
    } else if (p.interest === 'PM을 위한 프롬프트 모음집') {
      sheetName = 'PM프롬프트';
    } else if (p.interest === 'AI 시대 인과추론 실무 가이드') {
      sheetName = 'AI인과추론';
    } else {
          sheetName = '기타자료'; // 미등록 자료도 반드시 기록 (리드 유실 방지)
    }

    if (!sheetName) return ContentService.createTextOutput(JSON.stringify({status:'error',message:'Unknown type'})).setMimeType(ContentService.MimeType.JSON);
    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      if (p.type === '상담신청') {
        sheet.appendRow(['접수일시','회사명','담당자명','연락처','관심분야','예상인원','희망시기','추가문의']);
      } else {
        sheet.appendRow(['접수일시','회사명','담당자명','연락처','자료명']);
      }
    }

    if (p.type === '상담신청') {
      sheet.appendRow([
        p.timestamp, p.company, p.name, p.contact,
        p.interest || '-', p.headcount || '-', p.timing || '-', p.message || '-'
      ]);
      const consultData = {
        timestamp: p.timestamp,
        company:   p.company,
        name:      p.name,
        contact:   p.contact,
        interest:  p.interest || '-',
        headcount: p.headcount || '-',
        timing:    p.timing || '-',
        message:   p.message || '-',
      };
      sendConsultationAlert(consultData);
    } else {
      sheet.appendRow([p.timestamp, p.company, p.name, p.contact, p.interest || '-', toKST(new Date().toISOString())]);

      const data = {
        timestamp: p.timestamp,
        company:   p.company,
        name:      p.name,
        contact:   p.contact,
        interest:  p.interest,
      };
      sendAdminAlert(data);
      if (p.contact) sendUserEmail(data);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendConsultationAlert(data) {
  const subject = '[한빛+ 상담신청] ' + data.company + ' - ' + data.name;
  const htmlBody =
    '<div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#222">' +
      '<div style="background:#0d9488;padding:24px 32px;border-radius:8px 8px 0 0">' +
        '<h2 style="color:#fff;margin:0;font-size:20px">한빛+ 기업교육 — 무료 상담 신청</h2>' +
      '</div>' +
      '<div style="border:1px solid #e5e7eb;border-top:none;padding:32px;border-radius:0 0 8px 8px">' +
        '<p style="margin:0 0 20px;font-size:15px">새로운 무료 상담 신청이 접수되었습니다.</p>' +
        '<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;width:120px;color:#888;font-size:13px">신청일시</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px">' + data.timestamp + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">회사명</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px;font-weight:700">' + data.company + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">담당자명</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px">' + data.name + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">연락처</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px"><a href="mailto:' + data.contact + '" style="color:#0d9488;text-decoration:none">' + data.contact + '</a></td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">관심 분야</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px">' + data.interest + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">예상 인원</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px">' + data.headcount + '</td></tr>' +
          '<tr><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;color:#888;font-size:13px">희망 시기</td><td style="padding:8px 0;border-bottom:1px solid #f3f4f6;font-size:13px">' + data.timing + '</td></tr>' +
          '<tr><td style="padding:8px 0;color:#888;font-size:13px;vertical-align:top">추가 문의</td><td style="padding:8px 0;font-size:13px">' + data.message + '</td></tr>' +
        '</table>' +
      '</div>' +
    '</div>';

  const recipients = 'ksong@hanbit.co.kr, kyeonghwan@hanbit.co.kr, chaeun@hanbit.co.kr';
  GmailApp.sendEmail(recipients, subject, '', { from: SENDER_EMAIL, htmlBody: htmlBody });
}

function toKST(isoStr) {
    if (!isoStr) return '';
      const d = new Date(new Date(isoStr).getTime() + 9 * 60 * 60 * 1000);
        return d.getUTCFullYear() + '년 ' + (d.getUTCMonth()+1) + '월 ' + d.getUTCDate() + '일 ' +
            String(d.getUTCHours()).padStart(2,'0') + ':' + String(d.getUTCMinutes()).padStart(2,'0') + ' (KST)';
            }

function sendAdminAlert(data) {
  const subject = '[한빛+ 자료신청] ' + data.company + ' - ' + data.interest;
  const body =
    '새로운 자료 신청이 접수되었습니다.\n\n' +
    '• 자료명: '  + data.interest  + '\n' +
    '• 회사명: '  + data.company   + '\n' +
    '• 담당자: '  + data.name      + '\n' +
    '• 이메일: '  + data.contact   + '\n' +
        '·  신청일시:  ' + toKST(data.timestamp) + '\n';

  GmailApp.sendEmail(ADMIN_EMAIL, subject, body);
}

function sendUserEmail(data) {
  const downloadUrl = DOWNLOAD_LINKS[data.interest] || '';
  // 파일이 여러 개인 자료는 버튼을 그 수만큼 그린다 (없으면 기존과 동일하게 1개)
  const extras = DOWNLOAD_EXTRAS[data.interest] || null;
  
  // 파일이 1개면 기존처럼 큰 버튼 하나. 여러 개면 같은 버튼을 세 번 쌓지 않고
  // 목록으로 묶는다 — 덩어리가 반복되면 무엇을 눌러야 할지 한눈에 안 들어온다.
  const downloadButtons = extras
    ? '<p style="margin:26px 0 10px;font-size:12.5px;color:#5f7f7a;text-align:center">소개서 ' + extras.length + '종을 함께 보내드립니다</p>' +
      '<table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #cfe5e1;border-radius:10px;margin:0 0 4px">' +
        extras.map(function (x, i) {
          var line = i < extras.length - 1 ? 'border-bottom:1px solid #e6f1ef;' : '';
          return '<tr>' +
            '<td style="padding:15px 18px;' + line + '">' +
              '<a href="' + x.url + '" style="color:#134e4a;text-decoration:none;font-size:14.5px;font-weight:700">' + x.label + '</a>' +
            '</td>' +
            '<td align="right" style="padding:15px 18px;' + line + 'white-space:nowrap">' +
              '<a href="' + x.url + '" style="color:#0d9488;text-decoration:none;font-size:13px;font-weight:700">다운로드 &rarr;</a>' +
            '</td>' +
          '</tr>';
        }).join('') +
      '</table>'
    : '<div style="text-align:center;margin:28px 0">' +
        '<a href="' + downloadUrl + '" style="display:inline-block;background:#0d9488;color:#fff;padding:15px 44px;border-radius:8px;' +
        'text-decoration:none;font-weight:700;font-size:16px;line-height:1.4;white-space:nowrap">자료 다운로드 &rarr;</a>' +
      '</div>';
  const subject = '[한빛+] ' + data.interest + ' 자료를 보내드립니다';
  // 자료별 쿠폰. COUPON_BY_RESOURCE에 없으면 기본 쿠폰을 쓴다.
  const coupon = COUPON_BY_RESOURCE[data.interest] || COUPON;
  const couponBlock = !coupon.code ? '' : (
    '<div style="margin:28px 0 0;border:1px solid #fcd34d;background:#fffbeb;border-radius:10px;padding:22px 24px">' +
      '<div style="font-size:11px;font-weight:700;color:#b45309;letter-spacing:1px;margin-bottom:8px">GIFT FOR YOU</div>' +
      '<div style="font-size:17px;font-weight:800;color:#78350f;margin-bottom:10px;line-height:1.45">' + coupon.title + '</div>' +
      '<p style="margin:0 0 18px;font-size:13.5px;color:#7c5e2a;line-height:1.75">' + coupon.desc + '</p>' +
      '<div style="background:#fff;border:1px dashed #d97706;border-radius:8px;padding:14px 16px;text-align:center;margin-bottom:16px">' +
        '<div style="font-size:11px;color:#a16207;margin-bottom:6px">쿠폰 코드</div>' +
        '<div style="font-family:Menlo,Consolas,monospace;font-size:23px;font-weight:800;color:#78350f;letter-spacing:2px">' + coupon.code + '</div>' +
      '</div>' +
      (coupon.url ? '<div style="text-align:center"><a href="' + coupon.url + '" style="display:inline-block;background:#b45309;color:#fff;padding:12px 32px;border-radius:7px;text-decoration:none;font-weight:700;font-size:14px;white-space:nowrap">쿠폰 등록하러 가기 &rarr;</a></div>' : '') +
      '<p style="margin:16px 0 0;font-size:11.5px;color:#a16207;text-align:center;line-height:1.75">' +
        '한빛+ 회원가입(무료) 후<br/><strong>마이한빛 &rsaquo; 구매/혜택 &rsaquo; 쿠폰 &rsaquo; 쿠폰등록</strong>에서 코드를 입력하세요' +
        (coupon.expires ? '<br/><span style="color:#b9925a">유효기간: ' + coupon.expires + ' 까지</span>' : '') +
      '</p>' +
    '</div>'
  );

  const htmlBody =
    '<div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#222">' +
      '<div style="background:#0d9488;padding:24px 32px;border-radius:8px 8px 0 0">' +
        '<h2 style="color:#fff;margin:0;font-size:20px">한빛+ 기업교육</h2>' +
      '</div>' +
      '<div style="border:1px solid #e5e7eb;border-top:none;padding:32px;border-radius:0 0 8px 8px">' +
        '<p style="margin:0 0 8px">' + data.name + '님 안녕하세요.</p>' +
        '<p style="margin:0 0 8px;color:#555">한빛+ 기업교육에 관심 가져주셔서 진심으로 감사합니다.</p>' +
        '<p style="margin:0 0 24px;color:#555">신청해 주신 자료를 아래 버튼에서 바로 다운로드하실 수 있습니다.</p>' +
        '<div style="margin:0 0 20px;padding:14px 16px;background:#f0fdfa;border-left:3px solid #0d9488;border-radius:4px">' +
              '<div style="font-size:12px;color:#5f7f7a;margin-bottom:4px">신청하신 자료</div>' +
              '<div style="font-size:15px;font-weight:700;color:#134e4a;line-height:1.5">' + data.interest + '</div>' +
            '</div>' +
            downloadButtons +
        couponBlock +
            '<hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0"/>' +
        '<p style="font-size:13px;color:#888;margin:0 0 16px">' +
          '기업교육 문의: <a href="mailto:' + SENDER_EMAIL + '" style="color:#0d9488">' + SENDER_EMAIL + '</a><br/>' +
          '본 메일은 자료 신청 시 자동 발송됩니다.' +
        '</p>' +
        '<hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 16px"/>' +
        '<p style="font-size:12px;color:#aaa;margin:0">기업교육 담당자 안내</p>' +
        '<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px">' +
          '<tr>' +
            '<td width="48%" valign="top" style="border:1px solid #e5e7eb;border-radius:8px;padding:16px">' +
              '<p style="margin:0 0 2px;font-weight:700;font-size:14px">송경석 부장</p>' +
              '<p style="margin:0 0 2px;font-size:12px;color:#888">기업교육 총괄</p>' +
              '<p style="margin:0 0 2px;font-size:13px;color:#555">02-2128-8745</p>' +
              '<a href="mailto:ksong@hanbit.co.kr" style="font-size:13px;color:#0d9488;text-decoration:none">ksong@hanbit.co.kr</a>' +
            '</td>' +
            '<td width="4%"></td>' +
            '<td width="48%" valign="top" style="border:1px solid #e5e7eb;border-radius:8px;padding:16px">' +
              '<p style="margin:0 0 2px;font-weight:700;font-size:14px">장경환 책임</p>' +
              '<p style="margin:0 0 2px;font-size:12px;color:#888">영업 담당</p>' +
              '<p style="margin:0 0 2px;font-size:13px;color:#555">02-2128-8747</p>' +
              '<a href="mailto:kyeonghwan@hanbit.co.kr" style="font-size:13px;color:#0d9488;text-decoration:none">kyeonghwan@hanbit.co.kr</a>' +
            '</td>' +
          '</tr>' +
        '</table>' +
      '</div>' +
    '</div>';

  GmailApp.sendEmail(data.contact, subject, '', { from: SENDER_EMAIL, htmlBody: htmlBody });
}

function testConsultation() {
  const testData = {
    timestamp: new Date().toLocaleString('ko-KR'),
    company:   '테스트 주식회사',
    name:      '홍길동',
    contact:   'chaeun@hanbit.co.kr',
    interest:  'AI / 데이터',
    headcount: '20~50명',
    timing:    '3개월 이내',
    message:   '우리 팀 AI 역량 강화를 위한 교육을 문의드립니다.',
  };
  sendConsultationAlert(testData);
}
