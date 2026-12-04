import type { Policy } from './homePowerCostPolicy'

const languageNames = { zh: '简体中文', en: 'English' }

export const ductFlowCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '风管计算隐私政策',
    scope: '本政策适用于风管计算 iOS 应用（App Store 编号 6781169946）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames,
    sections: [
      {
        heading: '本机计算与项目记录',
        paragraphs: [
          '应用在您的设备上处理房间、楼层、系统编号、风量及单位、目标风速、宽高比和估算长度，并计算截面积、推荐风管尺寸、实际风速和估算阻力等结果。计算和保存项目记录无需联网。手动保存的记录包含工况输入和计算结果，可在本机查看或逐条删除。2.0 还可查看记录详情，并将已保存的输入载入计算页面。',
          '打开反馈页或提交反馈时，应用不会自动附带本机工况、项目记录、历史或计算结果。您主动填入反馈表单的信息会随提交发送。',
        ],
      },
      {
        heading: '查询反馈历史',
        paragraphs: [
          '打开设置中的「建议与反馈」时，如果本机尚无反馈用的安装标识，应用会生成一个随机标识（UUID）并保存在本机。打开列表时，即使未提交反馈，应用也会通过 HTTPS 发送 App Store 编号、安装标识、页码和每页条数，用于查询与此标识相关的历史反馈、处理状态和回复。下拉刷新、加载更多和提交成功后的列表刷新也会查询。使用反馈无需登录。',
          '1.1 的反馈查询和提交发往 api-dh.hao-tools.com。2.0 的这两类请求发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点击「提交反馈」时，应用会发送您填写的标题和正文，以及您选填的联系方式。提交还包含 App Store 编号、应用包标识、应用名称和版本、操作系统版本、通用设备型号、系统语言和地区。应用使用同一个安装 UUID 填写用户标识和设备标识。部分应用或系统字段仅在可读取时发送。',
          '这些信息用于处理您反馈的问题或建议，以及在反馈列表中显示处理状态和回复。',
        ],
      },
      {
        heading: '联系邮箱',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，可通过下方邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Duct Flow Calc Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Duct Flow Calc iOS app (App Store ID 6781169946).',
    navigationLabel: 'Privacy policy language',
    languageNames,
    sections: [
      {
        heading: 'On-device calculations and project records',
        paragraphs: [
          'The app handles room, floor, system identifier, airflow and unit, target air velocity, aspect ratio, and estimated duct length on your device. It calculates results such as cross-sectional area, recommended duct dimensions, actual air velocity, and estimated pressure loss. You can calculate and save projects offline. Records you save contain the inputs and results. You can view or delete individual records on your device. Version 2.0 also lets you view record details and load saved inputs into the calculator.',
          'The app does not automatically attach on-device inputs, project records, history, or calculation results when you open Feedback or submit feedback. Information you enter in the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Retrieving feedback history',
        paragraphs: [
          'When you open Suggestions & Feedback in Settings, the app generates and saves a random installation identifier (UUID) on your device if one is absent. Opening the list sends the App Store ID, installation identifier, page number, and page size over HTTPS, even if you have never submitted feedback. The request retrieves feedback history, status, and replies associated with that identifier. Pulling to refresh, loading more entries, and refreshing the list after a successful submission also make this request. You can use Feedback without signing in.',
          'Version 1.1 sends feedback history requests and submissions to api-dh.hao-tools.com. Version 2.0 uses api.yxcit.cn for both.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit Feedback, the app sends the title and message you entered and any contact details you chose to provide. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. The same installation UUID fills the user identifier and device identifier fields. Some app or system fields are sent only when available.',
          'This information is used to address the issues or suggestions you submit and show their status and replies in the Feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
