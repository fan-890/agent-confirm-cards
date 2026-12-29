/**
 * 智能体确认卡片组件（纯原生 JS，零依赖）
 *
 * 使用方法：
 *   createConfirmCard(document.getElementById("myContainer"), {
 *     title: "删除临时文件",
 *     description: "智能体准备清理缓存目录。",
 *     risk: "high",            // 可选值：'low' | 'medium' | 'high'
 *     details: "目标路径：/tmp/cache ...",
 *     status: "pending",       // 可选值：'pending' | 'approved' | 'rejected'
 *     expandDetails: false,    // 是否默认展开详情
 *     onApprove: (cardData) => {},
 *     onReject: (cardData) => {}
 *   });
 */

(function (global) {
  // 风险等级英文值 -> 中文标签映射
  const RISK_MAP = {
    low: { label: "低风险", className: "cc-risk-low" },
    medium: { label: "中风险", className: "cc-risk-medium" },
    high: { label: "高风险", className: "cc-risk-high" }
  };

  // 基础 HTML 转义，避免详情文本包含特殊字符时破坏结构
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * 渲染一张确认卡片到指定容器
   */
  function createConfirmCard(container, options) {
    const riskKey = RISK_MAP[options.risk] ? options.risk : "low";
    const riskInfo = RISK_MAP[riskKey];
    let currentStatus = options.status || "pending";
    let isExpanded = Boolean(options.expandDetails);

    const card = document.createElement("article");
    card.className = "cc-card";
    card.dataset.risk = riskKey;

    function updateView() {
      // 更新卡片整体状态类名
      card.classList.remove("is-approved", "is-rejected");
      if (currentStatus === "approved") card.classList.add("is-approved");
      if (currentStatus === "rejected") card.classList.add("is-rejected");

      const statusTextMap = {
        pending: "等待用户确认",
        approved: "✓ 已批准执行",
        rejected: "✕ 已拒绝操作"
      };

      const isPending = currentStatus === "pending";

      card.innerHTML = `
        <div class="cc-header">
          <h3 class="cc-title">${escapeHtml(options.title)}</h3>
          <span class="cc-risk-badge ${riskInfo.className}">${riskInfo.label}</span>
        </div>
        <p class="cc-desc">${escapeHtml(options.description)}</p>
        <div class="cc-details ${isExpanded ? "open" : ""}">${escapeHtml(options.details || "暂无额外参数详情")}</div>
        <div class="cc-footer">
          <div class="cc-actions">
            <button type="button" class="cc-btn cc-btn-approve" ${isPending ? "" : "disabled"}>批准</button>
            <button type="button" class="cc-btn cc-btn-reject" ${isPending ? "" : "disabled"}>拒绝</button>
            <button type="button" class="cc-btn cc-btn-detail">${isExpanded ? "收起详情" : "查看详情"}</button>
          </div>
          <span class="cc-status-text">${statusTextMap[currentStatus] || ""}</span>
        </div>
      `;

      // 绑定批准按钮事件
      const approveBtn = card.querySelector(".cc-btn-approve");
      approveBtn.addEventListener("click", () => {
        if (currentStatus !== "pending") return;
        currentStatus = "approved";
        updateView();
        if (typeof options.onApprove === "function") {
          options.onApprove(options);
        }
      });

      // 绑定拒绝按钮事件
      const rejectBtn = card.querySelector(".cc-btn-reject");
      rejectBtn.addEventListener("click", () => {
        if (currentStatus !== "pending") return;
        currentStatus = "rejected";
        updateView();
        if (typeof options.onReject === "function") {
          options.onReject(options);
        }
      });

      // 绑定查看/收起详情按钮事件
      const detailBtn = card.querySelector(".cc-btn-detail");
      detailBtn.addEventListener("click", () => {
        isExpanded = !isExpanded;
        updateView();
      });
    }

    updateView();
    container.appendChild(card);

    // 返回控制句柄，方便外部重置卡片状态
    return {
      element: card,
      reset() {
        currentStatus = "pending";
        isExpanded = false;
        updateView();
      }
    };
  }

  // 挂载到全局 window 对象，方便任何 HTML 页面直接调用
  global.createConfirmCard = createConfirmCard;
})(window);
