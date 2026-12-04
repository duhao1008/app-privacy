import type { Policy } from './homePowerCostPolicy'

export const taekwondoScorePadPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '跆拳道计分隐私政策',
    scope: '本政策适用于跆拳道计分 iOS 应用（App Store 编号 6779013058）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '本机计分、模板与历史',
        paragraphs: [
          '应用在本机处理双方比分、罚分、回合和休息计时。您可以输入双方名称和备注，并在本机保存比赛或训练模板。保存对局后，应用在本机历史中保留对局日期、模板名称、双方名称及比分和罚分、当前回合、备注以及计分和判罚事件。',
          '打开反馈页或提交反馈时，应用不会自动附带对局、模板或历史记录。您主动填入反馈表单的信息会随反馈提交。',
        ],
      },
      {
        heading: '打开反馈页面',
        paragraphs: [
          '打开设置中的「反馈」时，如果设备上还没有保存反馈用的安装标识，应用会生成并保存一个随机标识（UUID）。打开页面即会通过 HTTPS 发送 App Store 编号、安装标识、页码和每页条数，用于查询该安装的历史反馈、处理状态和回复。下拉刷新、加载更多和提交成功后的列表刷新也会发起查询。使用反馈无需登录。',
          '1.1 的列表查询和反馈提交发往 api-dh.hao-tools.com。2.0 的这两类请求发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点击「提交」时，应用会发送您填写的标题和正文，以及您选填的联系方式。提交还包含 App Store 编号、应用包标识、应用名称和版本、系统版本、通用设备型号、系统语言和地区。同一个安装 UUID 分别用作用户标识和设备标识。部分应用或系统字段仅在可读取时发送。',
          '这些信息用于处理您提交的问题或建议，并在反馈列表中显示处理状态和回复。',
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
    title: 'Taekwondo Score Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Taekwondo Score iOS app (App Store ID 6779013058).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: 'On-device scoring, templates, and history',
        paragraphs: [
          'The app handles scores, penalties, and round and break timers on your device. You can enter names and notes for a match and save match or training templates on your device. When you save a match, your on-device history includes the date, template name, names, scores and penalties for both sides, current round, notes, and scoring and penalty events.',
          'The app does not automatically attach matches, templates, or history when you open Feedback or submit feedback. Information you enter in the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Opening Feedback',
        paragraphs: [
          'When you open Feedback in Settings, the app generates and saves a random installation identifier (UUID) on your device if one is absent. Opening the page sends the App Store ID, installation identifier, page number, and page size over HTTPS to retrieve feedback history, status, and replies for that installation. Pulling to refresh, loading more entries, and refreshing the list after a successful submission also make this request. You can use Feedback without signing in.',
          'Version 1.1 sends list requests and feedback submissions to api-dh.hao-tools.com. Version 2.0 sends both types of requests to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title and message you entered and any contact details you chose to provide. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. The same installation UUID is used as both the user identifier and the device identifier. Some app or system fields are sent only when available.',
          'This information is used to address your questions or suggestions and show their status and replies in the Feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
