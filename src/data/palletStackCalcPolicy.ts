import type { Policy } from './homePowerCostPolicy'

export const palletStackCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '托盘码垛装箱计算器 隐私政策',
    scope: '更新日期为 2026 年 12 月 4 日。本政策说明托盘码垛装箱计算器 1.1 和 2.0 如何处理本机计算数据和应用内反馈信息。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '本机计算、保存与导出',
        paragraphs: [
          '托盘和纸箱尺寸、排布计算及其结果在设备上处理，保存的模板和方案也存储在本机。您可以通过系统分享功能导出结果。应用不会在反馈请求中自动附带这些数据或导出文件。',
        ],
      },
      {
        heading: '查看反馈与回复',
        paragraphs: [
          '应用内反馈无需登录。打开反馈页面时，应用会生成随机安装标识并保存在本机，或沿用已保存的标识。打开页面、刷新列表或加载更多记录时，应用会向反馈服务发送 App Store 应用标识、该安装标识和分页参数，以查询该安装的反馈记录及回复。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '当您提交反馈时，应用会发送您填写的标题、正文和选填的联系方式。请求还包含同一个安装标识、App Store 应用标识、应用包标识、应用名称和版本、操作系统版本、通用设备型号，以及设备的系统语言和地区设置。安装标识用于关联这次安装的反馈。我们使用反馈信息处理您提交的建议和问题，您可以在应用内查看反馈状态和回复。',
        ],
      },
      {
        heading: '隐私咨询',
        paragraphs: ['如对本政策或您提供的反馈信息有疑问，请通过下方邮箱联系我们。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Pallet Stack Calculator Privacy Policy',
    scope: 'Last updated December 4, 2026. This policy explains how Pallet Stack Calculator versions 1.1 and 2.0 handle on-device calculation data and in-app feedback.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'On-device calculations, saved plans, and exports',
        paragraphs: [
          'The app processes pallet and carton dimensions, stacking layouts, and calculation results on your device. It also stores saved templates and plans on your device. You can export results through the system share sheet. The app does not automatically attach any of this data or exported files to feedback requests.',
        ],
      },
      {
        heading: 'Viewing feedback and replies',
        paragraphs: [
          'In-app feedback requires no sign-in. When you open the feedback screen, the app generates and stores a random installation identifier on your device or reuses the identifier it saved earlier. When you open the screen, refresh the list, or load more records, the app sends its App Store app ID, that installation identifier, and pagination parameters to the feedback service to retrieve feedback and replies for that installation.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you submit feedback, the app sends the title, message, and any optional contact details you enter. The request also includes the same installation identifier, the App Store app ID, the app bundle ID, app name and version, operating system version, general device model, and the device’s system language and region settings. The installation identifier links feedback to this installation. We use feedback information to address the suggestions and issues you submit. You can view feedback status and replies in the app.',
        ],
      },
      {
        heading: 'Privacy questions',
        paragraphs: ['If you have questions about this policy or the information you provide in feedback, please contact us at the email address below.'],
      },
    ],
  },
}
