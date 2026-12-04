import type { Policy } from './homePowerCostPolicy'

export const screenCheckerPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '屏幕检测器隐私政策',
    scope: '本政策适用于屏幕检测器 1.1（构建版本 2）和 2.0（构建版本 3），于 2026 年 12 月 4 日更新。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '公司网站',
    sections: [
      {
        heading: '屏幕检测与结果',
        paragraphs: [
          '坏点、色彩渐变、灰阶、均匀性、触控和老化测试在设备上运行。您在逐项验屏中标记的结果显示在设备上。应用不会自动上传测试画面、触控数据或检测结果。',
          '如果您使用系统功能截取屏幕并分享，接收方由您选择。应用不会将检测画面或结果自动附加到反馈。',
        ],
      },
      {
        heading: '打开反馈页面',
        paragraphs: [
          '打开「设置」中的「反馈」页面时，应用会连接反馈服务，加载已有反馈、处理状态和回复。1.1 使用 api-dh.hao-tools.com，2.0 使用 api.yxcit.cn。下拉刷新、加载更多或成功提交后刷新时，也会向服务发出列表请求。',
          '第一次使用反馈功能时，应用会生成随机安装标识（UUID）并保存在本机。列表请求发送该标识、应用的 App Store 编号及分页参数，用于查找与本次安装对应的反馈和回复。App Store 编号用于标识应用。',
        ],
      },
      {
        heading: '提交反馈',
        paragraphs: [
          '点击「提交」时，应用会向同一反馈服务发送您填写的标题和内容。联系方式可以留空。若您填写了联系方式，应用也会一并发送。',
          '应用还会发送同一安装标识（分别作为用户标识和设备标识）、应用的 App Store 编号，以及可取得的应用包标识、应用名称、应用版本、系统版本、通用设备型号、语言和区域设置。区域来自系统设置。',
          '反馈内容和随附信息用于接收、了解和处理您报告的问题或建议，以及在反馈列表中显示处理状态和回复。',
        ],
      },
      {
        heading: '联系我们',
        paragraphs: ['如对本隐私政策或反馈信息的使用有疑问，请通过以下方式联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Screen Checker2 Privacy Policy',
    scope: 'This policy applies to Screen Checker2 versions 1.1 (build 2) and 2.0 (build 3). It was updated on December 4, 2026.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'Screen tests and results',
        paragraphs: [
          'Dead pixel, color gradient, grayscale, uniformity, touch, and screen aging tests run on your device. The results you mark during a guided check are displayed on your device. The app does not automatically upload test screens, touch data, or test results.',
          'If you take a screenshot and share it using system features, you choose who receives it. The app does not automatically attach test screens or results to feedback.',
        ],
      },
      {
        heading: 'Opening the Feedback page',
        paragraphs: [
          'When you open Feedback in Settings, the app connects to the feedback service to load previous submissions, their status, and replies. Version 1.1 uses api-dh.hao-tools.com, and version 2.0 uses api.yxcit.cn. The app also requests the list when you pull to refresh, load more entries, or refresh the list after a successful submission.',
          'When you first use Feedback, the app generates a random installation identifier (UUID) and stores it on your device. To retrieve feedback and replies for that installation, the list request sends the UUID, the app’s App Store ID, and pagination parameters. The App Store ID identifies the app.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title and message you entered to the same feedback service. Contact information is optional and is sent if you provide it.',
          'The app also sends the same installation UUID as both a user identifier and a device identifier. It includes the app’s App Store ID and, where available, the bundle identifier, app name, app version, operating system version, general device model, and language and region settings. The region comes from your system settings.',
          'The feedback and accompanying information are used to receive, understand, and address the issues or suggestions you report and to display their status and replies in the Feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us below.'],
      },
    ],
  },
}
