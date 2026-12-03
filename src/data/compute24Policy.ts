import type { Policy } from './homePowerCostPolicy'

export const compute24Policies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '益智算24 隐私政策',
    scope: '更新日期为 2026 年 12 月 4 日。本政策说明益智算24如何处理本机练习数据和应用内「建议与反馈」所涉及的信息。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '本机练习数据',
        paragraphs: [
          '答题过程、成绩和游戏历史在设备上处理。对于提供错题记录和重做功能的版本，这两项功能也在设备上处理数据。应用不会随反馈请求发送这些数据。',
        ],
      },
      {
        heading: '查看反馈和回复',
        paragraphs: [
          '打开「建议与反馈」页面、刷新列表或加载更多记录时，应用会向反馈服务发送 App Store 应用标识、应用随机生成并保存在本机的安装标识以及分页参数，用于查询该安装的反馈和回复。',
        ],
      },
      {
        heading: '提交反馈',
        paragraphs: [
          '当您主动提交反馈时，应用会发送您填写的标题、正文和选填的联系方式，同时发送同一个安装标识、App Store 应用标识、应用包标识、应用名称和版本、操作系统版本、通用设备型号，以及设备的系统语言和地区设置。',
          '我们使用这些信息处理您提交的建议和问题。客服人员可以通过云小创的管理平台查看和回复反馈。您可以在应用内查看反馈状态和收到的回复。',
        ],
      },
      {
        heading: '隐私咨询',
        paragraphs: ['如对本政策或反馈中提供的信息有疑问，请通过下方邮箱联系我们。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Compute 24 Privacy Policy',
    scope: 'Last updated December 4, 2026. This policy explains how Compute 24 handles on-device practice data and information involved in the in-app Suggestions & Feedback feature.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'On-device practice data',
        paragraphs: [
          'The app processes your answer steps, scores, and game history on your device. In versions with missed-problem records and retry features, those features also process data on your device. The app does not send any of this data with feedback requests.',
        ],
      },
      {
        heading: 'Viewing feedback and replies',
        paragraphs: [
          'When you open the Suggestions & Feedback screen, refresh the list, or load more records, the app sends its App Store app ID, a random installation identifier that it generates and stores on your device, and pagination parameters to the feedback service to retrieve feedback and replies for that installation.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you choose to submit feedback, the app sends the title, message, and any optional contact details you enter. It also sends the same installation identifier, the App Store app ID, the app bundle ID, app name and version, operating system version, general device model, and the device’s system language and region settings.',
          'We use this information to address the suggestions and issues you submit. Our support staff can review and reply to feedback through the company’s management platform. You can view feedback status and any replies in the app.',
        ],
      },
      {
        heading: 'Privacy questions',
        paragraphs: ['If you have questions about this policy or the information you provide in feedback, contact us at the email address below.'],
      },
    ],
  },
}
