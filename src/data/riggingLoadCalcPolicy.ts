import type { Policy } from './homePowerCostPolicy'

export const riggingLoadCalcPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '吊装载荷计算助手2026 隐私政策',
    scope: '最后更新于 2026 年 12 月 4 日。本政策适用于吊装载荷计算助手2026 的 1.1 和 2.0 版，说明应用如何处理本机项目和应用内反馈。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '本机核算和项目保存',
        paragraphs: [
          '吊装载荷核算在您的设备上进行。应用将当前项目和保存的项目记录保存在本机，包括载荷输入、索具配置和现场检查清单的勾选状态。应用内反馈请求不会自动附带这些数据或核算结果。2.0 的待复核汇总和清单定位也在设备上处理。',
        ],
      },
      {
        heading: '查看反馈记录和回复',
        paragraphs: [
          '应用内反馈无需登录。首次使用反馈时，应用生成随机安装标识（UUID）并保存在本机，后续查询和提交沿用该标识。',
          '打开设置中的反馈页面时，应用会自动联网查询。下拉刷新或成功提交反馈后也会重新查询。应用向反馈服务发送 App Store 应用标识、安装标识和分页参数（第 1 页，每页 100 条），以显示此次安装的反馈记录、处理状态和回复。1.1 使用 api-dh.hao-tools.com，2.0 使用 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '当您点击提交时，应用会发送您填写的标题、正文和选填的联系方式。应用还会发送 App Store 应用标识、应用包标识、应用名称和版本、操作系统版本、通用设备型号，以及设备的系统语言和地区。请求中的用户标识和设备标识使用同一个安装 UUID。',
          '我们使用这些信息关联本次安装的反馈记录，处理您提交的问题或建议，并在应用内显示反馈状态和回复。',
        ],
      },
      {
        heading: '联系与隐私咨询',
        paragraphs: ['如对本政策或反馈信息的处理有疑问，请通过下方邮箱联系我们。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Rigging Load Calculator2026 Privacy Policy',
    scope: 'Last updated December 4, 2026. This policy applies to Rigging Load Calculator2026 versions 1.1 and 2.0 and explains how the app handles on-device project data and in-app feedback.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'On-device calculations and saved projects',
        paragraphs: [
          'The app performs rigging load calculations on your device. It stores your current project and saved project records on the device, including load inputs, rigging configurations, and the items you check off on the site checklist. In-app feedback requests do not automatically include this data or your calculation results. Version 2.0 builds the pending-review summary and locates selected checklist items on your device.',
        ],
      },
      {
        heading: 'Viewing feedback history and replies',
        paragraphs: [
          'In-app feedback requires no sign-in. When you first use feedback, the app generates a random installation identifier (UUID), stores it on your device, and reuses it for later queries and submissions.',
          'When you open Feedback in Settings, the app automatically connects to retrieve your feedback history. It queries again when you pull to refresh or after a successful submission. The app sends its App Store app ID, the installation identifier, and pagination parameters (page 1, 100 items per page) to the feedback service to show feedback history, status, and replies for that installation. Version 1.1 uses api-dh.hao-tools.com, and version 2.0 uses api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title, message, and any optional contact details you enter. It also sends the App Store app ID, app bundle ID, app name and version, operating system version, general device model, and the device’s system language and region. The user ID and device ID in the request both use the same installation UUID.',
          'We use this information to associate feedback with your installation, address the issues or suggestions you submit, and display feedback status and replies in the app.',
        ],
      },
      {
        heading: 'Contact and privacy questions',
        paragraphs: ['If you have questions about this policy or how feedback information is handled, please contact us at the email address below.'],
      },
    ],
  },
}
