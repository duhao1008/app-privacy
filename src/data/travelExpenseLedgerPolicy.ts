import type { Policy } from './homePowerCostPolicy'

export const travelExpenseLedgerPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '差旅报销台账助手2026 隐私政策',
    scope: '本政策适用于差旅报销台账助手2026 iOS 应用（App Store 编号 6781989080）的 1.1（构建版本 2）和 2.0（构建版本 3）。更新于 2026 年 12 月 5 日。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '本机台账与凭证照片',
        paragraphs: [
          '应用在本机保存并处理您录入的差旅项目、目的地、客户或部门、日期、同行人员、补贴及里程、费用、票据状态和备注，用于维护台账及计算报销汇总。您可从系统照片选择器选取凭证照片。保存费用时，应用将所选图片的副本随该笔费用保存在本机台账中。',
        ],
      },
      {
        heading: '导出 PDF 与系统分享',
        paragraphs: [
          '您可以导出全库汇总或单个项目。应用在本机生成临时 PDF，其中包含差旅项目信息、费用汇总和明细及票据状态，不嵌入凭证照片。应用将 PDF 交给 iOS 分享面板，由您选择保存位置、发送对象或使用的应用或服务。',
        ],
      },
      {
        heading: '打开反馈页面',
        paragraphs: [
          '打开设置中的「反馈」时，如果本机尚无反馈用的安装标识，应用会生成并保存一个随机标识（UUID）。打开页面即会通过 HTTPS 发送 App Store 编号、安装标识、页码及每页条数，用于查询该安装的反馈历史、处理状态和回复。下拉刷新、加载更多和成功提交后的列表刷新也会发起查询。使用反馈无需登录。',
          '1.1 的反馈查询和提交发往 api-dh.hao-tools.com。2.0 的这两类请求发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点击「提交」时，应用会发送您填写的标题和正文，以及您选填的联系方式。提交还包含 App Store 编号、应用包标识、应用名称和版本、系统版本、通用设备型号、系统语言和地区。同一个安装 UUID 分别用作用户标识和设备标识。部分字段仅在可读取时发送。',
          '这些信息用于处理您提交的问题或建议，并在反馈列表中显示处理状态和回复。应用在查询或提交反馈时均不会自动附带台账、凭证照片或导出的 PDF。您自行填入反馈表单的信息会随反馈提交。',
        ],
      },
      {
        heading: '联系我们',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，可通过以下邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Travel Expense Ledger 2026 Privacy Policy',
    scope: 'This policy applies to versions 1.1 (build 2) and 2.0 (build 3) of the Travel Expense Ledger 2026 iOS app (App Store ID 6781989080). Updated December 5, 2026.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: 'On-device ledger and receipt photos',
        paragraphs: [
          'The app stores and processes trip details on your device to maintain the ledger and calculate reimbursement totals. These details include projects, destinations, clients or departments, dates, travelers, allowances, mileage, expenses, receipt status, and notes. You can select a receipt photo through the system photo picker. When you save the expense, the app stores a copy of the selected image with the expense in the on-device ledger.',
        ],
      },
      {
        heading: 'PDF exports and system sharing',
        paragraphs: [
          'You can export a summary of the full ledger or a single trip. The app generates a temporary PDF on your device. The PDF contains trip information, expense totals and details, and receipt status. Receipt photos are excluded. The app passes the PDF to the iOS share sheet, where you choose where to save it, who to send it to, or which app or service to use.',
        ],
      },
      {
        heading: 'Opening Feedback',
        paragraphs: [
          'When you open Feedback in Settings, the app generates and saves a random installation identifier (UUID) on your device if one is absent. Opening the page sends the App Store ID, installation identifier, page number, and page size over HTTPS to retrieve feedback history, status, and replies for that installation. Pulling to refresh, loading more entries, and refreshing after a successful submission also make this request. You can use Feedback without signing in.',
          'Version 1.1 sends feedback list requests and submissions to api-dh.hao-tools.com. Version 2.0 sends both types of requests to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title and message you entered and any contact details you chose to provide. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. The same installation UUID is used as both the user identifier and the device identifier. Some fields are sent only when available.',
          'This information is used to respond to your questions or suggestions and display status and replies in the Feedback list. The app does not automatically attach your ledger, receipt photos, or exported PDFs to feedback requests or submissions. Information you enter in the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
