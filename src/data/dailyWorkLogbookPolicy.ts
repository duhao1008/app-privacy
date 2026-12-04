import type { Policy } from './homePowerCostPolicy'

export const dailyWorkLogbookPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '工作台账隐私政策',
    scope: '本政策适用于工作台账 iOS 应用（App Store 编号 6775756345）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: '英文' },
    sections: [
      {
        heading: '本机工作记录和设置',
        paragraphs: [
          '应用在设备上保存您记录的日报、待办及其状态，以及语言和深色模式偏好。周报由应用在设备上汇总当周的日报和待办。记录、查找和汇总工作内容无需登录，也无需连接反馈服务。',
        ],
      },
      {
        heading: '主动复制日报和周报',
        paragraphs: [
          '当您点按「复制」时，应用会将当前日报草稿或周报文本写入 iOS 系统剪贴板。您可以自行选择在何处粘贴。',
        ],
      },
      {
        heading: '查询反馈历史',
        paragraphs: [
          '首次打开设置中的反馈页面时，应用会生成一个随机安装标识（UUID），并将其保存在本机；已有标识时会继续使用。即使您从未提交过反馈，打开该页也会通过 HTTPS 发送 App Store 编号、安装标识、页码和每页条数，以查询与该安装标识关联的反馈、处理状态和回复。下拉刷新、加载更多及提交成功后刷新列表时也会查询。反馈功能无需登录。',
          '1.1 版的反馈查询和提交发往 api-dh.hao-tools.com，2.0 版发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '当您点按提交时，应用会通过 HTTPS 发送您填写的标题、正文和您选填的联系方式。应用还会发送 App Store 编号、应用包标识、应用名称和版本、操作系统版本、通用设备型号、系统语言和地区。部分字段仅在系统或应用提供时发送。提交时，同一安装 UUID 会同时用作用户标识和设备标识。',
          '反馈信息用于处理您提交的建议或问题，并在反馈列表中显示处理状态和回复。查询或提交反馈时，应用不会自动附带您的日报、周报或待办。您自行填入反馈表单的内容会随提交发送。',
        ],
      },
      {
        heading: '联系',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，可以通过以下邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Work Logbook Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Work Logbook iOS app (App Store ID 6775756345).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: 'Simplified Chinese', en: 'English' },
    sections: [
      {
        heading: 'Work records and settings on your device',
        paragraphs: [
          'The app saves your daily logs, tasks and their status, and your language and dark mode preferences on your device. It creates weekly reports on your device from that week’s daily logs and tasks. You can record, find, and summarize your work without signing in or connecting to the feedback service.',
        ],
      },
      {
        heading: 'Copying daily logs and weekly reports',
        paragraphs: [
          'When you tap Copy, the app places your current daily log draft or weekly report text on the iOS system clipboard. You choose where to paste it.',
        ],
      },
      {
        heading: 'Retrieving feedback history',
        paragraphs: [
          'When you first open the feedback page in Settings, the app creates a random installation identifier (UUID) and saves it on your device. It reuses the identifier if one already exists. Opening this page sends the App Store ID, installation identifier, page number, and page size over HTTPS to retrieve feedback, status, and replies associated with that identifier, even if you have never submitted feedback. Pulling to refresh, loading more entries, and refreshing the list after a successful submission also make this request. Feedback does not require signing in.',
          'Version 1.1 sends feedback history requests and submissions to api-dh.hao-tools.com. Version 2.0 sends both to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends your title, message, and any contact details you choose to provide over HTTPS. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. Some fields are sent only when available from the system or app. The app uses the same installation UUID as both the user identifier and device identifier in the submission.',
          'Feedback information is used to address your suggestions or issues and display their status and replies in the feedback list. The app does not automatically attach your daily logs, weekly reports, or tasks when it retrieves or submits feedback. Anything you enter in the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
