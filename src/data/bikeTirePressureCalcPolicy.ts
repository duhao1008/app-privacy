import type { Policy } from './homePowerCostPolicy'

export const bikeTirePressureCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '骑行胎压隐私政策',
    scope: '本政策适用于骑行胎压 iOS 应用（App Store 编号 6779561210）的 1.1（构建版本 2）和 2.0（构建版本 3）。更新于 2026 年 12 月 4 日。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '胎压计算、车辆预设与历史记录',
        paragraphs: [
          '骑手体重、车重、胎宽、轮径、路况、轮胎配置和车型等输入由设备处理。应用在本机计算前后轮胎压，并用所选单位显示结果。您可以在本机保存车辆预设，或将输入和计算结果保存到历史记录。2.0 可在结果页展开查看本次计算参数。',
          '计算输入、结果、车辆预设和历史记录留在设备上。打开反馈页或提交反馈时，应用不会自动发送这些数据。',
        ],
      },
      {
        heading: '打开反馈页面',
        paragraphs: [
          '首次打开「设置」中的「反馈」页面时，如果本机尚无反馈用的安装标识，应用会生成一个随机标识（UUID）并保存在设备上。打开该页面即会通过 HTTPS 发送应用的 App Store 编号、安装标识、页码和每页条数，以查询该安装的历史反馈、处理状态和回复。下拉刷新、加载更多和成功提交后的列表刷新也会发起查询。使用反馈无需登录。',
          '1.1 的列表查询与反馈提交发往 api-dh.hao-tools.com。2.0 的这两类请求发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点击「提交」时，应用会发送您填写的标题和正文，以及您选填的联系方式。提交还会发送应用的 App Store 编号、应用包标识、应用名称和版本、系统版本、通用设备型号、系统语言和地区，以及同一个安装 UUID（分别作为用户标识和设备标识）。部分字段仅在可从应用或系统读取时发送。',
          '这些信息用于接收和处理您提交的问题或建议，并在反馈列表中显示处理状态和回复。',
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
    title: 'Bike Tire PSI Privacy Policy',
    scope: 'This policy applies to versions 1.1 (build 2) and 2.0 (build 3) of the Bike Tire PSI iOS app (App Store ID 6779561210). Updated December 4, 2026.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: 'Tire pressure calculations, bike presets, and history',
        paragraphs: [
          'The app handles inputs such as rider weight, bike weight, tire width, wheel size, road surface, tire setup, and bike type on your device. It calculates front and rear tire pressures on your device and displays them in the selected unit. You can save bike presets on your device or save the inputs and results to your history. In version 2.0, you can expand the result to review the parameters for that calculation.',
          'Calculation inputs, results, bike presets, and history stay on your device. The app does not automatically send these data when you open Feedback or submit feedback.',
        ],
      },
      {
        heading: 'Opening Feedback',
        paragraphs: [
          'When you first open Feedback in Settings, the app generates a random installation identifier (UUID) and saves it on your device if none is already saved. Opening Feedback sends the app’s App Store ID, this installation identifier, the page number, and the page size over HTTPS to request previous feedback, status, and replies for this installation. Pulling to refresh, loading more entries, and refreshing the list after a successful submission also make this request. You can use Feedback without signing in.',
          'Version 1.1 sends list requests and feedback submissions to api-dh.hao-tools.com. Version 2.0 sends both types of requests to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends the title and message you entered and any contact information you chose to provide. The submission also includes the app’s App Store ID, bundle identifier, app name and version, operating system version, general device model, system language and region, and the same installation UUID as both the user and device identifier. Some fields are sent only when available from the app or system.',
          'This information is used to receive and address the issues or suggestions you submit and to show their status and replies in the Feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
