import type { Policy } from './homePowerCostPolicy'

export const containerLoadCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '装柜计算 隐私政策',
    scope: '更新日期为 2026 年 12 月 4 日。本政策说明装柜计算 1.1 和 2.0 如何处理装柜数据及应用内反馈。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '本机计算、保存与分享',
        paragraphs: [
          '订单输入和装柜计算结果在设备上处理，您保存的方案存储在本机。您可以复制计算摘要或通过系统分享功能将其发送到您选择的目的地。应用不会在反馈请求中自动附带订单、方案、计算结果或导出内容。',
        ],
      },
      {
        heading: '查看反馈与回复',
        paragraphs: [
          '应用内反馈无需登录。首次使用反馈功能时，应用生成随机安装标识并保存在本机，后续沿用同一标识。打开反馈页面、下拉刷新或提交成功后刷新列表时，应用会向反馈服务发送 App Store 应用标识、安装标识和分页参数，以查询该安装的反馈记录、状态和回复。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '当您提交反馈时，应用会发送您填写的标题、正文和选填的联系方式。请求还包含同一安装标识、App Store 应用标识、应用包标识、应用名称和版本、操作系统版本、通用设备型号，以及设备系统语言和地区。安装标识用于关联这次安装的反馈。我们使用反馈信息处理您提交的建议和问题，您可以在应用内查看处理状态和回复。',
        ],
      },
      {
        heading: '隐私咨询',
        paragraphs: ['如对本政策或反馈信息的处理有疑问，请通过下方邮箱联系我们。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Container Load Calc Privacy Policy',
    scope: 'Last updated December 4, 2026. This policy explains how Container Load Calc versions 1.1 and 2.0 handle container loading data and in-app feedback.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'On-device calculations, saved plans, and sharing',
        paragraphs: [
          'The app processes order inputs and container loading results on your device. Plans you save are stored on your device. You can copy a calculation summary or use the system share sheet to send it to a destination you choose. The app does not automatically attach orders, plans, calculation results, or exported content to feedback requests.',
        ],
      },
      {
        heading: 'Viewing feedback and replies',
        paragraphs: [
          'In-app feedback requires no sign-in. The first time you use feedback, the app generates a random installation identifier, stores it on your device, and reuses it for later requests. When you open the feedback screen, pull to refresh, or the list refreshes after a successful submission, the app sends its App Store app ID, the installation identifier, and pagination parameters to the feedback service to retrieve feedback history, status, and replies for that installation.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you submit feedback, the app sends the title, message, and any optional contact details you enter. The request also includes the same installation identifier, the App Store app ID, the app bundle ID, app name and version, operating system version, general device model, and the device’s system language and region. The installation identifier links feedback to this installation. We use feedback information to address the suggestions and issues you submit. You can view feedback status and replies in the app.',
        ],
      },
      {
        heading: 'Privacy questions',
        paragraphs: ['If you have questions about this policy or how feedback information is handled, please contact us at the email address below.'],
      },
    ],
  },
}
