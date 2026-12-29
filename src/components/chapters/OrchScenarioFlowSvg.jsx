import { useId } from 'react';

export default function OrchScenarioFlowSvg({ type = 'strict' }) {
  const uid = useId().replace(/:/g, '');
  const aQ = `os-q-${uid}`;
  const aK = `os-k-${uid}`;
  const aV = `os-v-${uid}`;
  const aH = `os-h-${uid}`;

  const MarkerDefs = () => (
    <defs>
      <marker id={aQ} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7ab3f8" />
      </marker>
      <marker id={aK} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#63d48c" />
      </marker>
      <marker id={aV} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#eab354" />
      </marker>
      <marker id={aH} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d4735e" />
      </marker>
    </defs>
  );

  if (type === 'strict') {
    return (
      <div className="svg-wrap wide-scroll">
        <svg viewBox="0 0 720 198" role="img" aria-label="论文精读入库 Agent 确定性 Workflow 流程图">
          <MarkerDefs />

          {/* Input */}
          <rect x="12" y="64" width="84" height="54" rx="4" fill="#141418" stroke="rgba(255,255,255,0.22)" />
          <text x="54" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill="#f2efe9">PDF 输入</text>
          <text x="54" y="105" textAnchor="middle" fontSize="8.8" fill="#8c8a85">英文论文</text>

          {/* Step 1: Extract JSON */}
          <line x1="96" y1="91" x2="122" y2="91" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
          <rect x="124" y="64" width="124" height="54" rx="4" fill="rgba(122,179,248,0.12)" stroke="#7ab3f8" />
          <text x="186" y="86" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#f2efe9">Step 1 · 抽 JSON</text>
          <text x="186" y="104" textAnchor="middle" fontSize="8.6" fontFamily="var(--mono)" fill="#7ab3f8">title / claims / bib</text>

          {/* Gate: Hard Validation */}
          <line x1="248" y1="91" x2="274" y2="91" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
          <rect x="276" y="64" width="112" height="54" rx="4" fill="rgba(234,179,84,0.14)" stroke="#eab354" strokeWidth="1.4" />
          <text x="332" y="86" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="#f2efe9">硬校验闸门</text>
          <text x="332" y="104" textAnchor="middle" fontSize="8.6" fill="#eab354">字段 / 引用齐全?</text>

          {/* Fail branch downward */}
          <line x1="332" y1="118" x2="332" y2="144" stroke="#d4735e" strokeWidth="1.4" markerEnd={`url(#${aH})`} />
          <text x="342" y="135" fontSize="8.5" fill="#d4735e">缺字段</text>
          <rect x="266" y="146" width="132" height="36" rx="4" fill="rgba(212,115,94,0.14)" stroke="#d4735e" />
          <text x="332" y="168" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#d4735e">立即拦截并报错</text>

          {/* Pass -> Parallel branches */}
          <path d="M 388 91 L 414 91 L 414 48 L 434 48" fill="none" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
          <path d="M 388 91 L 414 91 L 414 134 L 434 134" fill="none" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
          <text x="412" y="29" textAnchor="middle" fontSize="8.3" fill="#63d48c">通过 · 并行</text>

          <rect x="436" y="22" width="128" height="52" rx="4" fill="rgba(122,179,248,0.12)" stroke="#7ab3f8" />
          <text x="500" y="44" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">A 路 · 方法与公式</text>
          <text x="500" y="61" textAnchor="middle" fontSize="8.5" fill="#7ab3f8">整理核心假设与符号</text>

          <rect x="436" y="108" width="128" height="52" rx="4" fill="rgba(79,209,197,0.12)" stroke="#4fd1c5" />
          <text x="500" y="130" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">B 路 · 实验对比表</text>
          <text x="500" y="147" textAnchor="middle" fontSize="8.5" fill="#4fd1c5">还原指标与 Baseline</text>

          {/* Merge -> Output */}
          <path d="M 564 48 L 584 48 L 584 91 L 600 91" fill="none" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
          <path d="M 564 134 L 584 134 L 584 91 L 600 91" fill="none" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />

          <rect x="602" y="64" width="106" height="54" rx="4" fill="rgba(99,212,140,0.14)" stroke="#63d48c" strokeWidth="1.4" />
          <text x="655" y="86" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">固定模板落盘</text>
          <text x="655" y="104" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#63d48c">reading_notes/</text>
        </svg>
      </div>
    );
  }

  if (type === 'refine') {
    return (
      <div className="svg-wrap wide-scroll">
        <svg viewBox="0 0 720 198" role="img" aria-label="论文摘要审稿打磨 Agent 评估回环流程图">
          <MarkerDefs />

          {/* Input */}
          <rect x="12" y="54" width="106" height="58" rx="4" fill="#141418" stroke="rgba(255,255,255,0.22)" />
          <text x="65" y="79" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="#f2efe9">实验正文</text>
          <text x="65" y="97" textAnchor="middle" fontSize="8.6" fontFamily="var(--mono)" fill="#8c8a85">+ metrics.csv</text>

          {/* Writer */}
          <line x1="118" y1="83" x2="148" y2="83" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />
          <rect x="150" y="54" width="136" height="58" rx="4" fill="rgba(122,179,248,0.12)" stroke="#7ab3f8" strokeWidth="1.3" />
          <text x="218" y="78" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#f2efe9">写手 Agent</text>
          <text x="218" y="96" textAnchor="middle" fontSize="8.7" fill="#7ab3f8">生成 / 修订摘要草稿</text>

          {/* Reviewer */}
          <line x1="286" y1="83" x2="316" y2="83" stroke="#eab354" strokeWidth="1.5" markerEnd={`url(#${aV})`} />
          <rect x="318" y="54" width="142" height="58" rx="4" fill="rgba(180,151,248,0.13)" stroke="#b497f8" strokeWidth="1.3" />
          <text x="389" y="78" textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#f2efe9">独立审稿员 Agent</text>
          <text x="389" y="96" textAnchor="middle" fontSize="8.6" fill="#b497f8">查字数 / 真值 / 逻辑</text>

          {/* Gate */}
          <line x1="460" y1="83" x2="486" y2="83" stroke="#eab354" strokeWidth="1.5" markerEnd={`url(#${aV})`} />
          <rect x="488" y="54" width="96" height="58" rx="4" fill="rgba(234,179,84,0.14)" stroke="#eab354" strokeWidth="1.4" />
          <text x="536" y="78" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">质检闸门</text>
          <text x="536" y="96" textAnchor="middle" fontSize="8.4" fill="#eab354">PASS 或满 3 轮?</text>

          {/* Pass branch */}
          <line x1="584" y1="83" x2="610" y2="83" stroke="#63d48c" strokeWidth="1.6" markerEnd={`url(#${aK})`} />
          <text x="596" y="73" textAnchor="middle" fontSize="8.4" fill="#63d48c">是</text>
          <rect x="612" y="54" width="96" height="58" rx="4" fill="rgba(99,212,140,0.14)" stroke="#63d48c" strokeWidth="1.4" />
          <text x="660" y="79" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="#f2efe9">定稿输出</text>
          <text x="660" y="97" textAnchor="middle" fontSize="8.6" fill="#63d48c">Abstract 终稿</text>

          {/* Reject feedback loop */}
          <path d="M 536 112 L 536 156 L 218 156 L 218 114" fill="none" stroke="#d4735e" strokeWidth="1.5" strokeDasharray="5 4" markerEnd={`url(#${aH})`} />
          <rect x="274" y="146" width="212" height="20" rx="10" fill="#0d0d11" stroke="rgba(212,115,94,0.45)" />
          <text x="380" y="159.5" textAnchor="middle" fontSize="8.8" fill="#d4735e">未达标 → 附具体挑刺意见打回重写（≤3 轮）</text>

          {/* Top subtle badge */}
          <text x="360" y="28" textAnchor="middle" fontSize="9.2" fontFamily="var(--mono)" fill="#8c8a85">
            职责分离原则：审稿员只提批评清单，不亲自代写，打破单模型自我感觉良好的盲区
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="svg-wrap wide-scroll">
      <svg viewBox="0 0 720 198" role="img" aria-label="训练 NaN 崩溃排查 Agent 分层混合流程图">
        <MarkerDefs />

        {/* Left fixed gate: Constrain */}
        <rect x="12" y="54" width="118" height="72" rx="4" fill="rgba(122,179,248,0.12)" stroke="#7ab3f8" strokeWidth="1.4" />
        <text x="71" y="75" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#7ab3f8">固定关卡 1</text>
        <text x="71" y="94" textAnchor="middle" fontSize="10.4" fontWeight="600" fill="#f2efe9">沙箱与白名单</text>
        <text x="71" y="112" textAnchor="middle" fontSize="8.4" fill="#a19f9a">限目录 · 禁删文件</text>

        <line x1="130" y1="90" x2="154" y2="90" stroke="#7ab3f8" strokeWidth="1.5" markerEnd={`url(#${aQ})`} />

        {/* Middle autonomous sandbox zone */}
        <rect x="156" y="18" width="406" height="154" rx="5" fill="rgba(234,179,84,0.045)" stroke="#eab354" strokeWidth="1.3" strokeDasharray="6 4" />
        <text x="359" y="36" textAnchor="middle" fontSize="9.2" fontFamily="var(--mono)" fontWeight="600" fill="#eab354">
          自主 ReAct 探索区（允许模型自由决定工具顺序 · 上限 6 步）
        </text>

        <rect x="172" y="58" width="106" height="54" rx="4" fill="#141418" stroke="#4fd1c5" />
        <text x="225" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">读日志/环境</text>
        <text x="225" y="99" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#4fd1c5">metrics.csv</text>

        <line x1="278" y1="85" x2="304" y2="85" stroke="#eab354" strokeWidth="1.4" markerEnd={`url(#${aV})`} />

        <rect x="306" y="58" width="108" height="54" rx="4" fill="#141418" stroke="#b497f8" />
        <text x="360" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">提出假设排查</text>
        <text x="360" y="99" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#b497f8">查 train.py/配置</text>

        <line x1="414" y1="85" x2="438" y2="85" stroke="#eab354" strokeWidth="1.4" markerEnd={`url(#${aV})`} />

        <rect x="440" y="58" width="106" height="54" rx="4" fill="#141418" stroke="#eab354" />
        <text x="493" y="81" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f2efe9">最小修改试跑</text>
        <text x="493" y="99" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#eab354">lr: 0.1 → 1e-3</text>

        {/* Internal loop arrow */}
        <path d="M 493 112 L 493 148 L 225 148 L 225 114" fill="none" stroke="#eab354" strokeWidth="1.3" strokeDasharray="4 3" markerEnd={`url(#${aV})`} />
        <rect x="272" y="138" width="174" height="19" rx="9" fill="#0f0f11" stroke="rgba(234,179,84,0.35)" />
        <text x="359" y="150.5" textAnchor="middle" fontSize="8.4" fill="#eab354">仍有报错 → 换假设继续（连败 3 次熔断）</text>

        {/* Right fixed gate: Verify + HITL */}
        <line x1="562" y1="90" x2="586" y2="90" stroke="#63d48c" strokeWidth="1.5" markerEnd={`url(#${aK})`} />
        <rect x="588" y="54" width="120" height="72" rx="4" fill="rgba(99,212,140,0.13)" stroke="#63d48c" strokeWidth="1.4" />
        <text x="648" y="75" textAnchor="middle" fontSize="8.4" fontFamily="var(--mono)" fill="#63d48c">固定关卡 2</text>
        <text x="648" y="94" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="#f2efe9">自动验收 + 确认</text>
        <text x="648" y="112" textAnchor="middle" fontSize="8.3" fill="#a19f9a">smoke test → 合并</text>
      </svg>
    </div>
  );
}
