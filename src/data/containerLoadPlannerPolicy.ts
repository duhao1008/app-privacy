import type { Policy } from './homePowerCostPolicy'

export const containerLoadPlannerPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '装柜助手 隐私政策',
    scope: '更新日期为 2026 年 12 月 4 日。本政策说明装柜助手 1.1 和 2.0 如何处理装柜方案及应用内反馈。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '本机计算、保存与分享',
        paragraphs: [
          '多货品清单、装柜计算和保存的方案在设备上处理。通过离线导出功能，您可使用系统分享将 TXT 交给您选定的目的地。应用内反馈请求不会自动附带多货品清单、方案、计算结果或导出文件。',
          '在 2.0 中，您可以通过系统文件选择器选取 CSV 文件。应用在设备上读取和处理文件，将您确认导入的货品添加到本机订单。应用不会在反馈请求中发送选取的 CSV 文件、订单数据或导出的 TXT 文件。',
        ],
      },
      {
        heading: '查看反馈与回复',
        paragraphs: [
          '应用内反馈无需登录。首次使用反馈功能时，应用生成随机安装标识并保存在本机，后续沿用同一标识。打开反馈页面、下拉刷新、加载更多或提交成功后刷新列表时，应用会向反馈服务发送 App Store 应用标识、安装标识和分页参数，以查询该安装的反馈记录、状态和回复。',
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
    title: 'Container Load Planner Privacy Policy',
    scope: 'Last updated December 4, 2026. This policy explains how Container Load Planner versions 1.1 and 2.0 handle saved loading plans and in-app feedback.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'On-device calculations, saved plans, and sharing',
        paragraphs: [
          'The app processes item lists, loading calculations, and saved plans on your device. You can use the offline export feature to send a TXT file through the system share sheet to a destination you choose. Feedback requests do not automatically include item lists, saved plans, calculation results, or exported files.',
          'In version 2.0, you can select a CSV file using the system file picker. The app reads and processes the file on your device and adds the items you confirm to your local order. The app does not send the selected CSV file, order data, or the exported TXT file as part of a feedback request.',
        ],
      },
      {
        heading: 'Viewing feedback and replies',
        paragraphs: [
          'In-app feedback requires no sign-in. The first time you use feedback, the app generates a random installation identifier, stores it on your device, and reuses it for later requests. When you open the feedback screen, pull to refresh, load more feedback, or the list refreshes after a successful submission, the app sends its App Store app ID, the installation identifier, and pagination parameters to the feedback service to retrieve feedback history, status, and replies for that installation.',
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
