import type { Policy } from './homePowerCostPolicy'

export const bendAllowanceCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '折弯余量计算器隐私政策',
    scope: '本政策适用于折弯余量计算器 1.1（构建版本 2）和 2.0（构建版本 3），更新于 2026 年 12 月 4 日。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '公司网站',
    sections: [
      {
        heading: '计算结果、材料模板与历史记录',
        paragraphs: [
          '折弯余量、折弯扣除量和展开长度等结果在您的设备上计算。应用在本机保存当前输入和备注。您可以把材料参数保存为模板，或把本次输入和结果保存到历史记录，在应用内恢复历史记录中的输入或清空历史。',
          '计算输入、结果、模板和历史记录由本机功能处理，反馈功能不会自动附带这些数据。如果您使用系统功能截屏并分享，分享内容和接收方由您选择。',
          '2.0 的结果参数复核在设备上显示板厚、内半径、折弯角、K 因子和单位，并在输入角与实际用于计算的角度不同时显示两个角度。反馈功能不会自动附带这些复核信息。',
        ],
      },
      {
        heading: '打开反馈页面',
        paragraphs: [
          '打开「设置」中的「反馈」时，应用会通过 HTTPS 查询这次安装对应的历史反馈、状态和回复。1.1 使用 api-dh.hao-tools.com，2.0 使用 api.yxcit.cn。下拉刷新、加载更多和成功提交后的刷新也会查询列表。',
          '第一次使用反馈功能时，应用会生成随机安装标识（UUID）并保存在本机。查询列表会发送此标识、应用的 App Store 编号及分页参数。使用反馈功能无需登录。',
        ],
      },
      {
        heading: '提交反馈',
        paragraphs: [
          '点击「提交」时，应用会向同一反馈服务发送您填写的标题和正文。您可以选填联系方式，填写的联系方式会随反馈一起发送。',
          '提交时也会发送应用的 App Store 编号、同一个安装 UUID（分别作为用户标识和设备标识）、应用包标识、应用名称、应用版本、系统版本、通用设备型号，以及系统设置中的语言和区域。部分字段仅在系统提供时发送。',
          '反馈和随附信息用于接收、了解和处理您报告的问题或建议，并在反馈列表中显示处理状态和回复。',
        ],
      },
      {
        heading: '联系我们',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，请通过以下方式联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Bend Allowance Calculator Privacy Policy',
    scope: 'This policy applies to Bend Allowance Calculator versions 1.1 (build 2) and 2.0 (build 3). It was updated on December 4, 2026.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'Calculations, material templates, and history',
        paragraphs: [
          'The app calculates bend allowance, bend deduction, flat length, and related results on your device. It stores your current inputs and note on the device. You can save material parameters as a template or save the current inputs and result to history. In the app, you can restore inputs from a history entry or clear the history.',
          'The app handles calculation inputs, results, templates, and history on your device. Feedback does not automatically include these data. If you take and share a screenshot using system features, you choose what to share and who receives it.',
          'In 2.0, the results review displays thickness, inside radius, bend angle, K-factor, and unit on your device. If the entered angle differs from the angle used in the calculation, it displays both. Feedback does not automatically include this review information.',
        ],
      },
      {
        heading: 'Opening Feedback',
        paragraphs: [
          'When you open Feedback in Settings, the app uses HTTPS to retrieve previous feedback, status, and replies for this installation. Version 1.1 uses api-dh.hao-tools.com, and version 2.0 uses api.yxcit.cn. Pulling to refresh, loading more entries, or refreshing after a successful submission also requests the list.',
          'When you first use Feedback, the app generates a random installation identifier (UUID) and stores it on your device. List requests send this identifier, the app’s App Store ID, and pagination parameters. You can use Feedback without signing in.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title and message you entered to the same feedback service. Contact information is optional. If you supply it, the app sends it with your feedback.',
          'The submission also includes the app’s App Store ID, the same installation UUID (as both the user identifier and the device identifier), the bundle identifier, app name, app version, operating system version, general device model, and the language and region from your system settings. Some fields are sent only when available from the system.',
          'Feedback and accompanying information are used to receive, understand, and address the issues or suggestions you report and to show their status and replies in the Feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or the use of feedback information, contact us below.'],
      },
    ],
  },
}
