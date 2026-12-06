/* 人物關係圖：每章一張，使用 Cytoscape.js */
(function () {
  // 節點：[id, 顯示名稱, 陣營, 狀態]  狀態：ok（預設）/ gone（化灰、失蹤）/ dead（死亡）
  // 關係：[A, B, 類型, 說明]  類型：family 家人 / love 戀人 / ally 夥伴 / mentor 師徒 / enemy 敵對 / tension 裂痕
  var DATA = {
    1: {
      nodes: [
        ['fury', '尼克·福瑞', 'shield'], ['coulson', '寇森', 'shield'],
        ['nat', '黑寡婦\n娜塔莎', 'shield'], ['clint', '鷹眼\n克林特', 'shield'],
        ['tony', '鋼鐵人\n東尼', 'hero'], ['pepper', '小辣椒', 'civ'], ['rhodey', '羅德', 'hero'],
        ['howard', '霍華·史塔克', 'civ', 'dead'],
        ['steve', '美國隊長\n史提夫', 'hero'], ['peggy', '佩姬·卡特', 'civ'], ['bucky', '巴奇', 'civ', 'gone'],
        ['skull', '紅骷髏', 'villain', 'gone'],
        ['thor', '索爾', 'asgard'], ['loki', '洛基', 'villain'], ['odin', '奧丁', 'asgard'],
        ['jane', '珍·佛斯特', 'civ'], ['selvig', '塞爾維格', 'civ'],
        ['bruce', '浩克\n班納', 'hero'], ['ross', '羅斯將軍', 'gov']
      ],
      edges: [
        ['thor', 'loki', 'family', '養兄弟'], ['odin', 'thor', 'family', '父子'], ['odin', 'loki', 'family', '養父'],
        ['thor', 'jane', 'love', '戀人'], ['jane', 'selvig', 'ally', '師生'], ['loki', 'selvig', 'enemy', '心智控制'],
        ['tony', 'pepper', 'love', '戀人'], ['tony', 'rhodey', 'ally', '摯友'], ['howard', 'tony', 'family', '父子'],
        ['howard', 'steve', 'ally', '二戰戰友'], ['steve', 'peggy', 'love', '錯過的戀人'], ['steve', 'bucky', 'ally', '童年摯友'],
        ['steve', 'skull', 'enemy', '宿敵'], ['tony', 'steve', 'tension', '互看不順眼'],
        ['fury', 'coulson', 'ally', '左右手'], ['fury', 'tony', 'mentor', '招募'], ['fury', 'steve', 'mentor', '招募'],
        ['fury', 'bruce', 'mentor', '招募'], ['fury', 'thor', 'mentor', '招募'],
        ['nat', 'clint', 'ally', '生死之交'], ['fury', 'nat', 'ally', '特務'], ['fury', 'clint', 'ally', '特務'],
        ['nat', 'tony', 'ally', '臥底觀察'], ['bruce', 'ross', 'enemy', '被追捕'], ['loki', 'fury', 'enemy', '搶宇宙魔方']
      ]
    },
    2: {
      nodes: [
        ['tony', '鋼鐵人\n東尼', 'hero'], ['pepper', '小辣椒', 'civ'], ['bruce', '浩克\n班納', 'hero'],
        ['steve', '美國隊長\n史提夫', 'hero'], ['sam', '獵鷹\n山姆', 'hero'], ['nat', '黑寡婦\n娜塔莎', 'hero'],
        ['clint', '鷹眼', 'hero'], ['fury', '尼克·福瑞', 'shield', 'gone'],
        ['bucky', '酷寒戰士\n巴奇', 'villain', 'gone'], ['pierce', '皮爾斯\n（九頭蛇）', 'villain', 'dead'],
        ['strucker', '史特拉克\n（九頭蛇）', 'villain'], ['wanda', '汪達', 'villain'], ['pietro', '皮特羅', 'villain'],
        ['thor', '索爾', 'asgard'], ['loki', '洛基\n（冒充奧丁）', 'asgard'], ['frigga', '芙麗嘉', 'asgard', 'dead'],
        ['jane', '珍·佛斯特', 'civ'],
        ['thanos', '薩諾斯', 'villain'], ['gamora', '卡魔拉', 'cosmic'], ['nebula', '涅布拉', 'villain'],
        ['quill', '星爵', 'cosmic'], ['rocket', '火箭', 'cosmic'], ['groot', '格魯特', 'cosmic']
      ],
      edges: [
        ['steve', 'bucky', 'tension', '摯友被洗腦'], ['steve', 'sam', 'ally', '新搭檔'], ['steve', 'nat', 'ally', '戰友'],
        ['pierce', 'bucky', 'enemy', '操控'], ['pierce', 'fury', 'enemy', '背叛'], ['steve', 'pierce', 'enemy', '對決'],
        ['strucker', 'wanda', 'enemy', '人體實驗'], ['strucker', 'pietro', 'enemy', '人體實驗'], ['wanda', 'pietro', 'family', '雙胞胎'],
        ['wanda', 'tony', 'enemy', '仇恨史塔克'], ['tony', 'pepper', 'love', '戀人'], ['tony', 'bruce', 'ally', '科學夥伴'],
        ['tony', 'steve', 'tension', '理念不同'], ['nat', 'clint', 'ally', '生死之交'], ['fury', 'steve', 'ally', '假死後暗中聯手'],
        ['thor', 'loki', 'tension', '被騙：以為弟弟死了'], ['thor', 'jane', 'love', '戀人'], ['frigga', 'loki', 'family', '養母'],
        ['frigga', 'thor', 'family', '母子'],
        ['thanos', 'gamora', 'family', '養父'], ['thanos', 'nebula', 'family', '養父'], ['gamora', 'nebula', 'tension', '敵對姊妹'],
        ['gamora', 'quill', 'ally', '隊友'], ['quill', 'rocket', 'ally', '隊友'], ['rocket', 'groot', 'ally', '搭檔']
      ]
    },
    3: {
      nodes: [
        ['tony', '鋼鐵人\n東尼', 'hero'], ['pepper', '小辣椒', 'civ'], ['rhodey', '戰爭機器\n羅德', 'hero'],
        ['peter', '蜘蛛人\n彼得', 'hero'], ['vision', '幻視', 'hero'], ['wanda', '汪達', 'rogue'],
        ['steve', '史提夫\n（逃亡中）', 'rogue'], ['sam', '獵鷹', 'rogue'], ['nat', '黑寡婦', 'rogue'],
        ['clint', '鷹眼\n（軟禁）', 'rogue'], ['scott', '蟻人\n（軟禁）', 'rogue'], ['bucky', '巴奇', 'wakanda'],
        ['tchalla', '黑豹\n特查拉', 'wakanda'], ['shuri', '舒莉', 'wakanda'],
        ['thor', '索爾', 'asgard'], ['loki', '洛基', 'asgard'], ['hulk', '浩克', 'hero'], ['valk', '瓦基麗', 'asgard'],
        ['strange', '奇異博士', 'magic'], ['wong', '王', 'magic'],
        ['quill', '星爵', 'cosmic'], ['gamora', '卡魔拉', 'cosmic'], ['nebula', '涅布拉', 'cosmic'],
        ['rocket', '火箭', 'cosmic'], ['groot', '格魯特', 'cosmic'], ['thanos', '薩諾斯', 'villain']
      ],
      edges: [
        ['tony', 'steve', 'enemy', '內戰後絕交'], ['tony', 'bucky', 'enemy', '殺父母之仇'], ['steve', 'bucky', 'ally', '摯友'],
        ['steve', 'sam', 'ally', '逃亡夥伴'], ['steve', 'nat', 'ally', '逃亡夥伴'], ['steve', 'wanda', 'ally', '逃亡夥伴'],
        ['steve', 'clint', 'ally', '內戰同陣營'], ['steve', 'scott', 'ally', '內戰同陣營'],
        ['tony', 'peter', 'mentor', '師徒'], ['tony', 'pepper', 'love', '訂婚'], ['tony', 'rhodey', 'ally', '摯友'],
        ['tony', 'vision', 'ally', '創造者'], ['wanda', 'vision', 'love', '秘密戀人'],
        ['tchalla', 'shuri', 'family', '兄妹'], ['tchalla', 'bucky', 'ally', '收留'], ['shuri', 'bucky', 'ally', '治好洗腦'],
        ['thor', 'loki', 'family', '終於和好'], ['thor', 'hulk', 'ally', '戰友'], ['thor', 'valk', 'ally', '戰友'],
        ['strange', 'wong', 'ally', '夥伴'], ['quill', 'gamora', 'love', '戀人'], ['gamora', 'nebula', 'family', '姊妹和解'],
        ['thanos', 'gamora', 'family', '養父'], ['nebula', 'thanos', 'enemy', '誓言復仇'], ['rocket', 'groot', 'ally', '搭檔'],
        ['quill', 'rocket', 'ally', '隊友'], ['hulk', 'nat', 'love', '中斷的曖昧']
      ]
    },
    4: {
      nodes: [
        ['tony', '東尼\n（困在泰坦星）', 'hero'], ['nebula', '涅布拉\n（困在泰坦星）', 'cosmic'],
        ['steve', '美國隊長', 'hero'], ['nat', '黑寡婦', 'hero'], ['thor', '索爾', 'asgard'], ['bruce', '班納', 'hero'],
        ['rhodey', '羅德', 'hero'], ['rocket', '火箭', 'cosmic'], ['okoye', '奧蔻耶', 'wakanda'],
        ['clint', '鷹眼', 'hero'], ['scott', '蟻人\n（困在量子領域）', 'hero'], ['carol', '驚奇隊長', 'cosmic'],
        ['pepper', '小辣椒', 'civ'], ['thanos', '薩諾斯\n（退休）', 'villain'],
        ['fury', '福瑞', 'shield', 'gone'], ['peter', '蜘蛛人', 'hero', 'gone'], ['strange', '奇異博士', 'magic', 'gone'],
        ['quill', '星爵', 'cosmic', 'gone'], ['wanda', '汪達', 'hero', 'gone'], ['bucky', '巴奇', 'wakanda', 'gone'],
        ['sam', '獵鷹', 'hero', 'gone'], ['tchalla', '黑豹', 'wakanda', 'gone'], ['hope', '黃蜂女', 'hero', 'gone'],
        ['groot', '格魯特', 'cosmic', 'gone'],
        ['gamora', '卡魔拉', 'cosmic', 'dead'], ['loki', '洛基', 'asgard', 'dead'], ['vision', '幻視', 'hero', 'dead']
      ],
      edges: [
        ['tony', 'nebula', 'ally', '一起漂流'], ['tony', 'peter', 'mentor', '在懷中化灰'], ['tony', 'steve', 'tension', '仍未和好'],
        ['tony', 'pepper', 'love', '未婚妻'], ['strange', 'tony', 'ally', '交出時間寶石救他'],
        ['steve', 'nat', 'ally', '戰友'], ['steve', 'bucky', 'ally', '摯友消失'], ['steve', 'sam', 'ally', '搭檔消失'],
        ['thor', 'rocket', 'ally', '新朋友'], ['thor', 'loki', 'family', '弟弟被殺'], ['thor', 'thanos', 'enemy', '沒砍頭的悔恨'],
        ['rocket', 'groot', 'ally', '搭檔消失'], ['rhodey', 'tony', 'ally', '摯友'], ['okoye', 'tchalla', 'ally', '國王消失'],
        ['carol', 'fury', 'ally', '呼叫器'], ['scott', 'hope', 'love', '戀人消失'], ['clint', 'nat', 'ally', '生死之交'],
        ['wanda', 'vision', 'love', '被迫親手犧牲'], ['thanos', 'gamora', 'family', '為寶石犧牲她'],
        ['nebula', 'thanos', 'enemy', '復仇'], ['quill', 'gamora', 'love', '戀人'], ['bruce', 'nat', 'love', '曖昧'],
        ['thanos', 'vision', 'enemy', '奪心靈寶石']
      ]
    },
    5: {
      nodes: [
        ['sam', '美國隊長\n山姆', 'hero'], ['bucky', '巴奇', 'tbolt'], ['yelena', '葉蓮娜', 'tbolt'],
        ['alexei', '紅衛士', 'tbolt'], ['walker', '約翰·沃克', 'tbolt'], ['ghost', '幽靈', 'tbolt'], ['bob', '鮑伯\n（哨兵）', 'tbolt'],
        ['val', '瓦倫蒂娜', 'gov'], ['ross', '紅浩克\n羅斯', 'villain'], ['bruce', '班納／浩克', 'hero'],
        ['thor', '索爾', 'asgard'], ['love', '愛', 'asgard'], ['loki', '洛基（變體）\n時間盡頭', 'asgard'],
        ['strange', '奇異博士', 'magic'], ['wong', '王', 'magic'], ['wanda', '汪達', 'magic', 'gone'],
        ['peter', '蜘蛛人\n彼得', 'hero'], ['ned', '奈德', 'civ'], ['mj', 'MJ', 'civ'],
        ['jean', '琴·葛蕾', 'xmen'], ['castle', '制裁者', 'civ'],
        ['shuri', '黑豹\n舒莉', 'wakanda'], ['namor', '納摩', 'wakanda'], ['mbaku', '姆巴庫', 'wakanda'],
        ['shang', '尚氣', 'hero'],
        ['reed', '李德', 'ff'], ['sue', '蘇珊', 'ff'], ['johnny', '強尼', 'ff'], ['ben', '班·格林', 'ff'], ['franklin', '富蘭克林', 'ff'],
        ['doom', '毀滅博士', 'villain'],
        ['xavier', 'X 教授', 'xmen'], ['magneto', '萬磁王', 'xmen'], ['beast', '野獸', 'xmen'],
        ['monica', '莫妮卡', 'hero'], ['carol', '驚奇隊長', 'cosmic'], ['kamala', '卡瑪拉', 'hero'],
        ['deadpool', '死侍', 'xmen'], ['wolverine', '金鋼狼', 'xmen']
      ],
      edges: [
        ['sam', 'bucky', 'ally', '史提夫留下的兄弟'], ['sam', 'val', 'enemy', '爭「復仇者」名號'], ['val', 'yelena', 'tension', '利用她當門面'],
        ['yelena', 'alexei', 'family', '假父女'], ['yelena', 'bucky', 'ally', '新復仇者'], ['yelena', 'walker', 'ally', '新復仇者'],
        ['yelena', 'ghost', 'ally', '新復仇者'], ['yelena', 'bob', 'ally', '救回他'], ['val', 'bob', 'enemy', '實驗品'],
        ['sam', 'ross', 'enemy', '擋下紅浩克'], ['ross', 'bruce', 'enemy', '多年宿敵'],
        ['thor', 'love', 'family', '養女'], ['thor', 'loki', 'family', '兄弟（變體）'],
        ['strange', 'wong', 'ally', '至尊法師'], ['strange', 'peter', 'tension', '施咒讓世人遺忘'], ['strange', 'wanda', 'enemy', '曾經對決'],
        ['peter', 'ned', 'ally', '可能恢復記憶'], ['peter', 'mj', 'love', '她已遺忘'], ['peter', 'jean', 'ally', '替她擋子彈'],
        ['peter', 'castle', 'tension', '理念不同'], ['peter', 'bruce', 'tension', '抑制晶片之爭'],
        ['shuri', 'namor', 'tension', '脆弱和平'], ['shuri', 'mbaku', 'ally', '盟友'], ['shang', 'wong', 'ally', '朋友'],
        ['reed', 'sue', 'love', '夫妻'], ['sue', 'johnny', 'family', '姊弟'], ['reed', 'ben', 'ally', '摯友'],
        ['reed', 'franklin', 'family', '兒子'], ['sue', 'franklin', 'family', '兒子'],
        ['doom', 'franklin', 'enemy', '盯上嬰兒'], ['doom', 'reed', 'enemy', '漫畫宿敵'],
        ['xavier', 'magneto', 'tension', '亦敵亦友'], ['xavier', 'beast', 'ally', '學生'], ['monica', 'beast', 'ally', '異宇宙相遇'],
        ['carol', 'monica', 'ally', '戰友'], ['carol', 'kamala', 'mentor', '偶像'], ['deadpool', 'wolverine', 'ally', '搭檔']
      ]
    }
  };

  var POS = {1: "fury:500,330 coulson:500,200 nat:480,560 clint:650,640 tony:290,220 pepper:120,110 rhodey:110,270 howard:300,60 steve:310,470 peggy:120,420 bucky:140,580 skull:320,660 thor:720,220 loki:880,350 odin:880,90 jane:720,60 selvig:1040,210 bruce:740,470 ross:920,540", 2: "tony:260,170 pepper:90,80 bruce:90,270 fury:450,80 pierce:640,120 steve:420,300 bucky:640,290 sam:280,430 nat:480,460 clint:380,600 strucker:820,220 wanda:740,400 pietro:900,400 thor:1080,120 loki:1240,220 frigga:1240,60 jane:1060,280 thanos:1040,520 gamora:920,650 nebula:1160,650 quill:900,810 rocket:1060,830 groot:1210,830", 3: "tony:300,250 pepper:120,120 rhodey:110,290 peter:190,430 vision:380,420 steve:640,250 sam:560,90 nat:740,100 wanda:560,420 clint:800,380 scott:830,240 bucky:500,580 tchalla:700,650 shuri:500,750 hulk:960,330 thor:1080,190 loki:1250,110 valk:1250,290 strange:120,620 wong:120,770 thanos:1080,560 gamora:960,690 nebula:1190,690 quill:920,840 rocket:1090,850 groot:1250,850", 4: "tony:300,260 nebula:110,140 peter:120,300 strange:300,430 pepper:120,450 rhodey:420,110 steve:570,250 sam:460,90 bucky:680,90 nat:600,420 clint:470,560 bruce:760,480 thanos:870,290 vision:940,120 wanda:1100,70 thor:1080,260 rocket:1200,140 groot:1340,140 loki:1220,370 gamora:1020,450 quill:1130,560 okoye:780,650 tchalla:930,720 carol:580,690 fury:430,740 scott:260,640 hope:110,640", 5: "ross:90,250 bruce:250,90 sam:250,280 val:120,450 bucky:430,330 yelena:330,520 alexei:500,450 walker:520,600 ghost:360,690 bob:170,620 peter:660,200 ned:560,70 mj:720,50 jean:840,120 castle:820,280 strange:680,360 wong:840,430 wanda:620,500 shang:1000,480 thor:1300,130 love:1460,60 loki:1460,210 shuri:1300,420 namor:1460,360 mbaku:1460,500 reed:820,720 sue:980,760 johnny:1130,810 ben:680,830 franklin:930,900 doom:1080,630 xavier:1300,700 magneto:1460,640 beast:1340,850 monica:1200,960 carol:1420,980 kamala:1300,1080 deadpool:170,880 wolverine:340,880"};

  var GROUPS = {
    hero: ['復仇者／英雄', '#c62828', '#ef6c6c'],
    shield: ['神盾局', '#1d4ed8', '#6b9cff'],
    gov: ['政府', '#475569', '#94a3b8'],
    asgard: ['阿斯嘉', '#b45309', '#f0a24a'],
    cosmic: ['宇宙勢力', '#be185d', '#f472b6'],
    magic: ['魔法師', '#0f766e', '#2dd4bf'],
    wakanda: ['瓦干達', '#4338ca', '#a5b4fc'],
    rogue: ['美隊派（逃犯）', '#9a3412', '#fdba74'],
    tbolt: ['新復仇者', '#6d28d9', '#c4b5fd'],
    ff: ['驚奇4超人', '#0369a1', '#38bdf8'],
    xmen: ['X 戰警／變種人', '#4d7c0f', '#a3e635'],
    villain: ['反派', '#262626', '#d4d4d4'],
    civ: ['平民／配角', '#78716c', '#a8a29e']
  };
  var EDGES = {
    family: ['家人', '#b45309', '#f0a24a', 'solid'],
    love: ['戀人', '#db2777', '#f472b6', 'solid'],
    ally: ['夥伴', '#15803d', '#4ade80', 'solid'],
    mentor: ['師徒／招募', '#1d4ed8', '#6b9cff', 'solid'],
    enemy: ['敵對', '#dc2626', '#f87171', 'solid'],
    tension: ['裂痕／心結', '#ea580c', '#fb923c', 'dashed']
  };

  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  function styleSheet() {
    var d = isDark() ? 2 : 1;
    var ink = css('--ink'), bg = css('--surface');
    var s = [
      { selector: 'node', style: {
        'label': 'data(label)', 'text-wrap': 'wrap', 'text-valign': 'bottom', 'text-margin-y': 4,
        'font-size': 15, 'color': ink, 'text-outline-color': bg, 'text-outline-width': 2,
        'width': 30, 'height': 30, 'border-width': 2, 'border-color': bg
      } },
      { selector: 'edge', style: {
        'width': 3, 'curve-style': 'bezier', 'label': 'data(label)', 'font-size': 13,
        'color': ink, 'text-background-color': bg, 'text-background-opacity': 0.9, 'text-background-padding': 2,
        'text-rotation': 'autorotate', 'opacity': 0.9
      } },
      { selector: 'node[status = "gone"]', style: { 'opacity': 0.45, 'border-style': 'dashed', 'border-color': ink } },
      { selector: 'node[status = "dead"]', style: { 'opacity': 0.45, 'shape': 'diamond', 'background-color': css('--muted') } },
      { selector: '.faded', style: { 'opacity': 0.08 } },
      { selector: 'node.focus', style: { 'width': 42, 'height': 42, 'font-size': 19, 'font-weight': 700 } }
    ];
    Object.keys(GROUPS).forEach(function (g) {
      s.splice(2, 0, { selector: 'node[group = "' + g + '"]', style: { 'background-color': GROUPS[g][d] } });
    });
    Object.keys(EDGES).forEach(function (k) {
      s.splice(2, 0, { selector: 'edge[type = "' + k + '"]', style: { 'line-color': EDGES[k][d], 'line-style': EDGES[k][3] } });
    });
    return s;
  }


  var graphs = {};
  function render(ch) {
    ch = String(ch);
    var box = document.querySelector('.graph[data-graph="' + ch + '"]');
    if (!box || !window.cytoscape || !DATA[ch]) return;
    if (graphs[ch]) { graphs[ch].resize(); graphs[ch].fit(undefined, 20); return; }
    var data = DATA[ch], els = [], pos = {};
    var el = box.querySelector('.cy'), portrait = el.clientWidth < el.clientHeight;  // 手機直式：把圖轉 90 度
    POS[ch].split(' ').forEach(function (t) {
      var a = t.split(':'), xy = a[1].split(','), x = +xy[0] * 0.8, y = +xy[1] * 0.8;
      pos[a[0]] = portrait ? { x: y, y: x } : { x: x, y: y };
    });
    data.nodes.forEach(function (n) { els.push({ data: { id: n[0], label: n[1], group: n[2], status: n[3] || 'ok' } }); });
    data.edges.forEach(function (e, i) { els.push({ data: { id: 'e' + i, source: e[0], target: e[1], type: e[2], label: e[3] } }); });
    var cy = cytoscape({
      container: box.querySelector('.cy'), elements: els, style: styleSheet(),
      userZoomingEnabled: ('ontouchstart' in window), minZoom: 0.2, maxZoom: 3, boxSelectionEnabled: false, autoungrabify: false,
      layout: { name: 'preset', positions: function (n) { return pos[n.id()]; }, fit: true, padding: 20 }
    });
    cy.fit(undefined, 20);
    graphs[ch] = cy;
    var info = box.querySelector('.cy-info');
    var defaultInfo = info.innerHTML;
    function reset() { cy.elements().removeClass('faded focus'); info.innerHTML = defaultInfo; }
    cy.on('tap', 'node', function (evt) {
      var n = evt.target, hood = n.closedNeighborhood();
      cy.elements().addClass('faded'); hood.removeClass('faded'); cy.nodes().removeClass('focus'); n.addClass('focus');
      var lines = n.connectedEdges().map(function (e) {
        var other = e.source().id() === n.id() ? e.target() : e.source();
        return '<li><b>' + other.data('label').replace(/\n/g, ' ') + '</b>：<span style="color:' +
          EDGES[e.data('type')][isDark() ? 2 : 1] + '">' + EDGES[e.data('type')][0] + '</span>・' + e.data('label') + '</li>';
      });
      info.innerHTML = '<b>' + n.data('label').replace(/\n/g, ' ') + '</b>（' + GROUPS[n.data('group')][0] +
        (n.data('status') === 'gone' ? '・消失中' : n.data('status') === 'dead' ? '・已死亡' : '') + '）' +
        '<ul>' + lines.join('') + '</ul>';
    });
    cy.on('tap', function (evt) { if (evt.target === cy) reset(); });
    box.querySelector('[data-z="in"]').onclick = function () { cy.zoom({ level: cy.zoom() * 1.25, renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } }); };
    box.querySelector('[data-z="out"]').onclick = function () { cy.zoom({ level: cy.zoom() / 1.25, renderedPosition: { x: cy.width() / 2, y: cy.height() / 2 } }); };
    box.querySelector('[data-z="fit"]').onclick = function () { reset(); cy.fit(undefined, 20); };
  }

  function buildLegends() {
    var d = isDark() ? 2 : 1;
    document.querySelectorAll('.graph').forEach(function (box) {
      var ch = box.dataset.graph, used = {}, usedE = {};
      DATA[ch].nodes.forEach(function (n) { used[n[2]] = 1; });
      DATA[ch].edges.forEach(function (e) { usedE[e[2]] = 1; });
      var h = '';
      Object.keys(GROUPS).forEach(function (g) { if (used[g]) h += '<span><i class="dot" style="background:' + GROUPS[g][d] + '"></i>' + GROUPS[g][0] + '</span>'; });
      h += '<br>';
      Object.keys(EDGES).forEach(function (k) { if (usedE[k]) h += '<span><i class="ln" style="border-top:3px ' + EDGES[k][3] + ' ' + EDGES[k][d] + '"></i>' + EDGES[k][0] + '</span>'; });
      if (DATA[ch].nodes.some(function (n) { return n[3] === 'gone'; })) h += '<span><i class="dot gone"></i>消失／下落不明</span>';
      if (DATA[ch].nodes.some(function (n) { return n[3] === 'dead'; })) h += '<span><i class="dot dead"></i>已死亡</span>';
      box.querySelector('.legend').innerHTML = h;
    });
  }

  window.renderGraph = render;
  window.refreshGraphTheme = function () {
    buildLegends();
    Object.keys(graphs).forEach(function (k) { graphs[k].style(styleSheet()); });
  };
  buildLegends();
})();
